import { describe, expect, it } from 'vitest';
import {
  formatRelativeTimeID,
  getCountdownParts,
  getLatestWishesLeaderboard,
} from './weddingHelpers';
import type { WishEntry } from '../types/wedding';

describe('getLatestWishesLeaderboard', () => {
  const sampleWishes: WishEntry[] = [
    {
      id: '1',
      guestName: 'Tamu Lama',
      status: 'hadir',
      guestCount: 1,
      message: 'Selamat ya',
      createdAt: '2026-12-01T10:00:00Z',
    },
    {
      id: '2',
      guestName: 'Tamu Terbaru',
      status: 'hadir',
      guestCount: 2,
      message: 'Barakallah!',
      createdAt: '2026-12-06T12:00:00Z',
    },
    {
      id: '3',
      guestName: 'Tamu Ketiga',
      status: 'berhalangan',
      guestCount: 1,
      message: 'Maaf berhalangan',
      createdAt: '2026-12-04T12:00:00Z',
    },
    {
      id: '4',
      guestName: 'Tamu Kedua',
      status: 'hadir',
      guestCount: 1,
      message: 'Bahagia selalu',
      createdAt: '2026-12-05T12:00:00Z',
    },
    {
      id: '5',
      guestName: 'Tamu Keempat',
      status: 'hadir',
      guestCount: 1,
      message: 'Langgeng selamanya',
      createdAt: '2026-12-03T12:00:00Z',
    },
    {
      id: '6',
      guestName: 'Tamu Kelima',
      status: 'hadir',
      guestCount: 1,
      message: 'Doa terbaik',
      createdAt: '2026-12-02T12:00:00Z',
    },
  ];

  it('sorts wishes by newest timestamp first and returns top 5', () => {
    const top5 = getLatestWishesLeaderboard(sampleWishes, 5);
    expect(top5).toHaveLength(5);
    expect(top5.map((w) => w.guestName)).toEqual([
      'Tamu Terbaru',
      'Tamu Kedua',
      'Tamu Ketiga',
      'Tamu Keempat',
      'Tamu Kelima',
    ]);
  });
});

describe('getCountdownParts', () => {
  it('computes days, hours, minutes, and seconds before target date', () => {
    const now = new Date('2027-05-14T06:58:55+07:00').getTime();
    const result = getCountdownParts('2027-05-15T08:00:00+07:00', now);
    expect(result).toEqual({
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 5,
      isFinished: false,
    });
  });

  it('returns finished state once target date has passed', () => {
    const now = new Date('2027-05-16T08:00:00+07:00').getTime();
    const result = getCountdownParts('2027-05-15T08:00:00+07:00', now);
    expect(result).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    });
  });
});

describe('formatRelativeTimeID', () => {
  it('formats recent seconds, minutes, and hours cleanly', () => {
    const now = new Date('2026-12-07T00:00:00Z').getTime();
    expect(formatRelativeTimeID('2026-12-06T23:59:30Z', now)).toBe('Baru saja');
    expect(formatRelativeTimeID('2026-12-06T23:50:00Z', now)).toBe('10 menit lalu');
    expect(formatRelativeTimeID('2026-12-06T21:00:00Z', now)).toBe('3 jam lalu');
  });
});
