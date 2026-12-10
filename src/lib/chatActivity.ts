import { supabase, isSupabaseConfigured } from "./supabase";

/**
 * Chat activity from the shared Supabase project.
 *
 * Struct syncs chats to the `chats` table (see Neo/src/lib/cloudSync.ts:
 * id, user_id, title, messages, settings, created_at, updated_at), where
 * `created_at` is when the chat session was initiated. Token usage itself
 * stays on-device in Struct (cloudSync.ts header), so the account menu's
 * contribution graph plots chats started per day instead — one cheap
 * `created_at`-only query, no message payloads.
 */

export interface DailyChatStarts {
  /** Local calendar date, YYYY-MM-DD. */
  date: string;
  chats: number;
}

export interface ChatActivitySummary {
  /** Ascending by date; only days with at least one initiated chat. */
  days: DailyChatStarts[];
  totalChats: number;
  /** Set when the Supabase read failed (e.g. RLS/grants) — days is empty then. */
  error: string | null;
}

const EMPTY_SUMMARY: ChatActivitySummary = { days: [], totalChats: 0, error: null };

function dateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Count chats initiated per day for the last `weeks` weeks (server-filtered). */
export async function getChatActivity(
  userId: string,
  weeks = 24,
): Promise<ChatActivitySummary> {
  if (!isSupabaseConfigured || !userId) return EMPTY_SUMMARY;
  const sb = supabase();
  if (!sb) return EMPTY_SUMMARY;

  const cutoff = new Date();
  cutoff.setHours(0, 0, 0, 0);
  cutoff.setDate(cutoff.getDate() - weeks * 7);

  const { data, error } = await sb
    .from("chats")
    .select("created_at")
    .eq("user_id", userId)
    .gte("created_at", cutoff.toISOString())
    // Newest first: if the within-window count ever exceeds the limit,
    // the dropped rows are the oldest, never today's.
    .order("created_at", { ascending: false })
    .limit(5000);

  if (error) {
    return { ...EMPTY_SUMMARY, error: error.message };
  }

  const byDay = new Map<string, number>();
  for (const row of data ?? []) {
    const created = row.created_at ? new Date(row.created_at) : null;
    if (!created || Number.isNaN(created.getTime())) continue;
    const key = dateKey(created);
    byDay.set(key, (byDay.get(key) ?? 0) + 1);
  }

  const days = [...byDay.entries()]
    .map(([date, chats]) => ({ date, chats }))
    .sort((a, b) => a.date.localeCompare(b.date));
  return {
    days,
    totalChats: days.reduce((sum, day) => sum + day.chats, 0),
    error: null,
  };
}
