import { useCallback, useEffect, useMemo, useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import type { AttendanceStatus, WishEntry } from '../types/wedding';
import { getLatestWishesLeaderboard } from '../utils/weddingHelpers';

const WISHES_STORAGE_KEY = 'wedinv_widodo_wilujeng_wishes_v1';
const GUEST_STORAGE_KEY = 'wedinv_widodo_wilujeng_guest_v1';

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

/**
 * Mengelola penyimpanan lokal nama tamu hadir dan daftar ucapan/RSVP
 * beserta selector Leaderboard Top 5 ucapan terbaru.
 */
export function useWeddingStorage() {
  const [guestName, setGuestNameState] = useState<string>(loadInitialGuestName);
  const [wishes, setWishes] = useState<WishEntry[]>(loadInitialWishes);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Abaikan error kuota/private mode
    }
  }, [wishes]);

  const saveGuestName = useCallback((name: string) => {
    const clean = name.trim();
    setGuestNameState(clean);
    try {
      window.localStorage.setItem(GUEST_STORAGE_KEY, clean);
    } catch {
      // Abaikan error private mode
    }
  }, []);

  const addWish = useCallback((payload: AddWishPayload): WishEntry => {
    const entry: WishEntry = {
      id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      guestName: payload.guestName.trim(),
      status: payload.status,
      guestCount: payload.status === 'hadir' ? Math.max(1, payload.guestCount) : 1,
      message: payload.message.trim(),
      createdAt: new Date().toISOString(),
    };
    setWishes((prev) => [entry, ...prev]);
    return entry;
  }, []);

  const topFiveLatestWishes = useMemo(
    () => getLatestWishesLeaderboard(wishes, 5),
    [wishes],
  );

  const sortedAllWishes = useMemo(
    () => getLatestWishesLeaderboard(wishes, wishes.length),
    [wishes],
  );

  const attendanceSummary = useMemo(() => {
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
    guestName,
    saveGuestName,
    wishes: sortedAllWishes,
    topFiveLatestWishes,
    attendanceSummary,
    addWish,
  };
}
