import { useCallback, useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import type { Id } from '../../convex/_generated/dataModel';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { AttendanceStatus, WishEntry } from '../types/wedding';
import { getLatestWishesLeaderboard } from '../utils/weddingHelpers';

const WISHES_STORAGE_KEY = 'wedinv_widodo_wilujeng_wishes_v1';
const GUEST_STORAGE_KEY = 'wedinv_widodo_wilujeng_guest_v1';
const LEADERBOARD_QUERY_LIMIT = 100;
const HAS_CONVEX = Boolean(import.meta.env.VITE_CONVEX_URL);

function loadInitialWishes(): WishEntry[] {
  try {
    const raw = window.localStorage.getItem(WISHES_STORAGE_KEY);
    if (!raw) return WEDDING_CONFIG.initialWishes;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fallback ke seed data jika localStorage tidak tersedia atau rusak
  }
  return WEDDING_CONFIG.initialWishes;
}

function loadInitialGuestName(): string {
  try {
    return window.localStorage.getItem(GUEST_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export interface AddWishPayload {
  guestName: string;
  status: AttendanceStatus;
  guestCount: number;
  message: string;
}

export interface AttendanceSummary {
  totalWishes: number;
  attendingCount: number;
  totalHeadcount: number;
  absentCount: number;
}

interface WishesDataState {
  wishes: WishEntry[];
  topFiveLatestWishes: WishEntry[];
  attendanceSummary: AttendanceSummary;
  isLoadingWishes: boolean;
  addWish: (payload: AddWishPayload) => Promise<void>;
}

function useConvexWishes(): WishesDataState {
  const leaderboard = useQuery(api.wishes.listLeaderboard, {
    limit: LEADERBOARD_QUERY_LIMIT,
  });

  const addWishMutation = useMutation(api.wishes.add).withOptimisticUpdate(
    (localStore, args) => {
      const current = localStore.getQuery(api.wishes.listLeaderboard, {
        limit: LEADERBOARD_QUERY_LIMIT,
      });
      if (!current) return;

      const sanitizedCount =
        args.status === 'hadir'
          ? Math.max(1, Math.min(20, Math.floor(args.guestCount || 1)))
          : 1;

      const optimisticWish = {
        id: `optimistic-${Date.now()}` as Id<'wishes'>,
        guestName: args.guestName.trim(),
        status: args.status,
        guestCount: sanitizedCount,
        message: args.message.trim(),
        createdAt: Date.now(),
      };

      localStore.setQuery(
        api.wishes.listLeaderboard,
        { limit: LEADERBOARD_QUERY_LIMIT },
        {
          wishes: [optimisticWish, ...current.wishes].slice(
            0,
            LEADERBOARD_QUERY_LIMIT,
          ),
          summary: {
            totalWishes: current.summary.totalWishes + 1,
            attendingCount:
              current.summary.attendingCount +
              (args.status === 'hadir' ? 1 : 0),
            totalHeadcount:
              current.summary.totalHeadcount +
              (args.status === 'hadir' ? sanitizedCount : 0),
            absentCount:
              current.summary.absentCount +
              (args.status === 'berhalangan' ? 1 : 0),
          },
        },
      );
    },
  );

  const wishes = useMemo<WishEntry[]>(() => {
    if (!leaderboard) return [];
    return leaderboard.wishes.map((item) => ({
      id: item.id,
      guestName: item.guestName,
      status: item.status,
      guestCount: item.guestCount,
      message: item.message,
      createdAt: new Date(item.createdAt).toISOString(),
    }));
  }, [leaderboard]);

  const topFiveLatestWishes = useMemo(() => wishes.slice(0, 5), [wishes]);

  const attendanceSummary = useMemo<AttendanceSummary>(
    () =>
      leaderboard?.summary ?? {
        totalWishes: 0,
        attendingCount: 0,
        totalHeadcount: 0,
        absentCount: 0,
      },
    [leaderboard],
  );

  const addWish = useCallback(
    async (payload: AddWishPayload): Promise<void> => {
      await addWishMutation({
        guestName: payload.guestName.trim(),
        status: payload.status,
        guestCount:
          payload.status === 'hadir' ? Math.max(1, payload.guestCount) : 1,
        message: payload.message.trim(),
      });
    },
    [addWishMutation],
  );

  return {
    wishes,
    topFiveLatestWishes,
    attendanceSummary,
    isLoadingWishes: leaderboard === undefined,
    addWish,
  };
}

function useLocalWishes(): WishesDataState {
  const [wishes, setWishes] = useState<WishEntry[]>(loadInitialWishes);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Abaikan error kuota/private mode
    }
  }, [wishes]);

  const addWish = useCallback(async (payload: AddWishPayload): Promise<void> => {
    const entry: WishEntry = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      guestName: payload.guestName.trim(),
      status: payload.status,
      guestCount:
        payload.status === 'hadir' ? Math.max(1, payload.guestCount) : 1,
      message: payload.message.trim(),
      createdAt: new Date().toISOString(),
    };
    setWishes((prev) => [entry, ...prev]);
  }, []);

  const topFiveLatestWishes = useMemo(
    () => getLatestWishesLeaderboard(wishes, 5),
    [wishes],
  );

  const sortedAllWishes = useMemo(
    () => getLatestWishesLeaderboard(wishes, wishes.length),
    [wishes],
  );

  const attendanceSummary = useMemo<AttendanceSummary>(() => {
    let attendingCount = 0;
    let totalHeadcount = 0;
    let absentCount = 0;

    for (const wish of wishes) {
      if (wish.status === 'hadir') {
        attendingCount += 1;
        totalHeadcount += wish.guestCount || 1;
      } else {
        absentCount += 1;
      }
    }

    return {
      totalWishes: wishes.length,
      attendingCount,
      totalHeadcount,
      absentCount,
    };
  }, [wishes]);

  return {
    wishes: sortedAllWishes,
    topFiveLatestWishes,
    attendanceSummary,
    isLoadingWishes: false,
    addWish,
  };
}

/**
 * Mengelola nama tamu (lokal) serta daftar ucapan/RSVP real-time via Convex
 * (dengan fallback otomatis ke localStorage jika VITE_CONVEX_URL tidak diatur).
 */
export function useWeddingStorage() {
  const [guestName, setGuestNameState] = useState<string>(loadInitialGuestName);
  const wishesState = HAS_CONVEX ? useConvexWishes() : useLocalWishes();

  const saveGuestName = useCallback((name: string) => {
    const clean = name.trim();
    setGuestNameState(clean);
    try {
      window.localStorage.setItem(GUEST_STORAGE_KEY, clean);
    } catch {
      // Abaikan error private mode
    }
  }, []);

  return {
    guestName,
    saveGuestName,
    ...wishesState,
  };
}
