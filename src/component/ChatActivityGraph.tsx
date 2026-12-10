import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { IoBarChartOutline } from "react-icons/io5";
import { getChatActivity, type ChatActivitySummary } from "../lib/chatActivity";

/**
 * GitHub-style contribution heatmap (after unlumen's 21st.dev graph),
 * plotting days Struct chats were initiated — per-day `chats.created_at`
 * counts pulled from Supabase (see src/lib/chatActivity.ts).
 * Fetches lazily the first time `enabled` becomes true (dropdown opened)
 * and caches per user for the lifetime of the mounted menu.
 */

const WEEKS = 24;
const LEVEL_COLORS = [
  "rgba(247, 243, 234, 0.08)",
  "#6b3410",
  "#b45309",
  "#f97316",
  "#fdba74",
];

function dateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function formatDayLabel(key: string): string {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en", {
    month: "short",
    day: "numeric",
  });
}

interface Cell {
  key: string;
  chats: number;
  level: number;
  future: boolean;
  label: string;
}

export function ChatActivityGraph({
  userId,
  enabled,
  hideHeader = false,
}: {
  userId: string | null;
  enabled: boolean;
  /** Skip the built-in label/total row (when a page section title replaces it). */
  hideHeader?: boolean;
}) {
  const [summary, setSummary] = useState<ChatActivitySummary | null>(null);
  const fetchedForRef = useRef<string | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!enabled || !userId || fetchedForRef.current === userId) return;
    fetchedForRef.current = userId;
    let cancelled = false;
    void getChatActivity(userId, WEEKS).then((next) => {
      if (!cancelled) setSummary(next);
    });
    return () => {
      cancelled = true;
    };
  }, [enabled, userId]);

  const { cells, maxDaily } = useMemo(() => {
    const byDate = new Map((summary?.days ?? []).map((day) => [day.date, day.chats]));
    const max = Math.max(0, ...byDate.values());

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // Sunday of the first displayed week.
    const start = new Date(today);
    start.setDate(start.getDate() - ((WEEKS - 1) * 7 + start.getDay()));

    const built: Cell[][] = [];
    for (let week = 0; week < WEEKS; week += 1) {
      const column: Cell[] = [];
      for (let weekday = 0; weekday < 7; weekday += 1) {
        const date = new Date(start);
        date.setDate(start.getDate() + week * 7 + weekday);
        const key = dateKey(date);
        const chats = byDate.get(key) ?? 0;
        const future = date > today;
        const level =
          future || chats === 0 || max === 0
            ? 0
            : chats === 1
              ? 1
              : Math.min(4, 2 + Math.floor(2 * Math.sqrt(chats / max)));
        column.push({
          key,
          chats,
          level,
          future,
          label: `${formatDayLabel(key)} — ${chats} chat${chats === 1 ? "" : "s"} started`,
        });
      }
      built.push(column);
    }
    return { cells: built, maxDaily: max };
  }, [summary]);

  const loading = enabled && summary === null;
  const failed = summary !== null && Boolean(summary.error);
  const hasChats = (summary?.totalChats ?? 0) > 0;
  const delay = (week: number, weekday: number) =>
    reduceMotion ? 0 : Math.min(0.6, (week * 7 + weekday) * 0.003);

  return (
    <div aria-live="polite">
      {!hideHeader && (
        <div className="flex items-baseline justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-[0.72rem] font-medium text-[var(--ink-2)]">
            <IoBarChartOutline aria-hidden="true" className="h-3.5 w-3.5 text-[var(--faint)]" />
            Chat activity
          </span>
          <span className="font-mono text-[0.66rem] tracking-wide text-[var(--faint)]">
            {loading
              ? "loading…"
              : `${summary?.totalChats ?? 0} chat${summary?.totalChats === 1 ? "" : "s"} · 6 mo`}
          </span>
        </div>
      )}

      <div
        className="mt-2.5 grid gap-[3px]"
        style={{
          gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))`,
          gridTemplateRows: "repeat(7, minmax(0, 1fr))",
          // Cells are emitted week-by-week (column-major); without this,
          // grid auto-flow row-major scrambles every date's position.
          gridAutoFlow: "column",
        }}
        role="img"
        aria-label={
          loading
            ? "Loading chat activity"
            : `Chat activity heatmap for the last ${WEEKS} weeks. ${summary?.totalChats ?? 0} chats started.`
        }
      >
        {cells.flatMap((column, week) =>
          column.map((cell, weekday) =>
            cell.future ? (
              <div key={cell.key} className="aspect-square w-full" />
            ) : (
              <motion.div
                key={cell.key}
                className="aspect-square w-full rounded-[2px]"
                style={{ backgroundColor: LEVEL_COLORS[cell.level] }}
                title={cell.label}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.18, delay: delay(week, weekday) }}
                whileHover={reduceMotion ? undefined : { scale: 1.35 }}
              />
            ),
          ),
        )}
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <span className="truncate text-[0.64rem] text-[var(--faint)]">
          {failed
            ? "Couldn’t load chats from Supabase."
            : loading
              ? "Reading your chats from Supabase…"
              : hasChats
                ? `Last ${WEEKS} weeks · peak day ${maxDaily} chat${maxDaily === 1 ? "" : "s"}`
                : "No chats yet — start one in Struct."}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[0.58rem] uppercase tracking-wide text-[var(--faint)]">
          Less
          {LEVEL_COLORS.map((color) => (
            <span
              key={color}
              className="h-2 w-2 rounded-[2px]"
              style={{ backgroundColor: color }}
            />
          ))}
          More
        </span>
      </div>
    </div>
  );
}
