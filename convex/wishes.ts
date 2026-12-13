import { ConvexError, v } from "convex/values";
import {
  internalMutation,
  mutation,
  query,
  type MutationCtx,
} from "./_generated/server";

const attendanceStatusValidator = v.union(
  v.literal("hadir"),
  v.literal("berhalangan"),
);

const wishItemValidator = v.object({
  id: v.id("wishes"),
  guestName: v.string(),
  status: attendanceStatusValidator,
  guestCount: v.number(),
  message: v.string(),
  createdAt: v.number(),
});

const summaryValidator = v.object({
  totalWishes: v.number(),
  attendingCount: v.number(),
  totalHeadcount: v.number(),
  absentCount: v.number(),
});

const MAX_GUEST_NAME_LENGTH = 100;
const MAX_MESSAGE_LENGTH = 1000;
const DEFAULT_LIMIT = 100;
const MAX_LIMIT = 200;

/**
 * Mengambil daftar ucapan terbaru (terurut descending berdasarkan waktu kirim)
 * beserta ringkasan kehadiran secara real-time untuk seluruh pengunjung.
 */
export const listLeaderboard = query({
  args: {
    limit: v.optional(v.number()),
  },
  returns: v.object({
    wishes: v.array(wishItemValidator),
    summary: summaryValidator,
  }),
  handler: async (ctx, args) => {
    const requested = args.limit ?? DEFAULT_LIMIT;
    const boundedLimit = Math.max(1, Math.min(MAX_LIMIT, Math.floor(requested)));

    const rows = await ctx.db
      .query("wishes")
      .withIndex("by_createdAt")
      .order("desc")
      .take(boundedLimit);

    const stats = await ctx.db
      .query("wishStats")
      .withIndex("by_key", (q) => q.eq("key", "global"))
      .unique();

    return {
      wishes: rows.map((row) => ({
        id: row._id,
        guestName: row.guestName,
        status: row.status,
        guestCount: row.guestCount,
        message: row.message,
        createdAt: row.createdAt,
      })),
      summary: stats
        ? {
            totalWishes: stats.totalWishes,
            attendingCount: stats.attendingCount,
            totalHeadcount: stats.totalHeadcount,
            absentCount: stats.absentCount,
          }
        : {
            totalWishes: 0,
            attendingCount: 0,
            totalHeadcount: 0,
            absentCount: 0,
          },
    };
  },
});

/**
 * Menambahkan ucapan & konfirmasi kehadiran tamu baru.
 * Menggunakan timestamp server (Date.now()) agar ucapan terbaru selalu
 * muncul di posisi #1 (paling atas) leaderboard secara real-time.
 */
export const add = mutation({
  args: {
    guestName: v.string(),
    status: attendanceStatusValidator,
    guestCount: v.number(),
    message: v.string(),
  },
  returns: wishItemValidator,
  handler: async (ctx, args) => {
    const guestName = args.guestName.trim();
    const message = args.message.trim();

    if (!guestName) {
      throw new ConvexError("Mohon isi nama Anda terlebih dahulu.");
    }
    if (guestName.length > MAX_GUEST_NAME_LENGTH) {
      throw new ConvexError(
        `Nama maksimal ${MAX_GUEST_NAME_LENGTH} karakter.`,
      );
    }
    if (!message) {
      throw new ConvexError(
        "Mohon tuliskan ucapan atau doa restu untuk kedua mempelai.",
      );
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      throw new ConvexError(
        `Ucapan maksimal ${MAX_MESSAGE_LENGTH} karakter.`,
      );
    }

    const sanitizedCount =
      args.status === "hadir"
        ? Math.max(1, Math.min(20, Math.floor(args.guestCount || 1)))
        : 1;
    const createdAt = Date.now();

    const id = await ctx.db.insert("wishes", {
      guestName,
      status: args.status,
      guestCount: sanitizedCount,
      message,
      createdAt,
    });

    const existingStats = await ctx.db
      .query("wishStats")
      .withIndex("by_key", (q) => q.eq("key", "global"))
      .unique();

    const deltaAttending = args.status === "hadir" ? 1 : 0;
    const deltaHeadcount = args.status === "hadir" ? sanitizedCount : 0;
    const deltaAbsent = args.status === "berhalangan" ? 1 : 0;

    if (existingStats) {
      await ctx.db.patch("wishStats", existingStats._id, {
        totalWishes: existingStats.totalWishes + 1,
        attendingCount: existingStats.attendingCount + deltaAttending,
        totalHeadcount: existingStats.totalHeadcount + deltaHeadcount,
        absentCount: existingStats.absentCount + deltaAbsent,
      });
    } else {
      await ctx.db.insert("wishStats", {
        key: "global",
        totalWishes: 1,
        attendingCount: deltaAttending,
        totalHeadcount: deltaHeadcount,
        absentCount: deltaAbsent,
      });
    }

    return {
      id,
      guestName,
      status: args.status,
      guestCount: sanitizedCount,
      message,
      createdAt,
    };
  },
});

async function syncWishStats(ctx: MutationCtx) {
  let totalWishes = 0;
  let attendingCount = 0;
  let totalHeadcount = 0;
  let absentCount = 0;

  for await (const wish of ctx.db.query("wishes")) {
    totalWishes += 1;
    if (wish.status === "hadir") {
      attendingCount += 1;
      totalHeadcount += wish.guestCount || 1;
    } else {
      absentCount += 1;
    }
  }

  const existingStats = await ctx.db
    .query("wishStats")
    .withIndex("by_key", (q) => q.eq("key", "global"))
    .unique();

  const nextStats = {
    totalWishes,
    attendingCount,
    totalHeadcount,
    absentCount,
  };

  if (existingStats) {
    await ctx.db.patch("wishStats", existingStats._id, nextStats);
  } else {
    await ctx.db.insert("wishStats", {
      key: "global",
      ...nextStats,
    });
  }

  return nextStats;
}

/**
 * Utilitas internal untuk menyinkronkan ulang ringkasan `wishStats`
 * apabila ada baris ucapan yang dihapus manual dari Convex Dashboard.
 */
export const recalculateStats = internalMutation({
  args: {},
  returns: summaryValidator,
  handler: async (ctx) => {
    return await syncWishStats(ctx);
  },
});

/**
 * Utilitas internal untuk menghapus ucapan tertentu berdasarkan ID
 * lalu otomatis menyinkronkan ulang ringkasan kehadiran (`wishStats`).
 */
export const removeByIds = internalMutation({
  args: {
    ids: v.array(v.id("wishes")),
  },
  returns: v.object({
    deletedCount: v.number(),
    summary: summaryValidator,
  }),
  handler: async (ctx, args) => {
    let deletedCount = 0;

    for (const id of args.ids) {
      const existing = await ctx.db.get("wishes", id);
      if (existing) {
        await ctx.db.delete("wishes", id);
        deletedCount += 1;
      }
    }

    const summary = await syncWishStats(ctx);
    return { deletedCount, summary };
  },
});
