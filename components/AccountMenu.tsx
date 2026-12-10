import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  IoChevronDown,
  IoChevronForward,
  IoDownloadOutline,
  IoKeyOutline,
  IoLogOutOutline,
  IoPersonCircleOutline,
} from "react-icons/io5";
import { AnimatePresence, motion } from "motion/react";
import { openAuthModal } from "../src/lib/authModal";
import { signOut } from "../src/lib/auth";
import { isSupabaseConfigured } from "../src/lib/supabase";
import { useAccount } from "../src/lib/useAccount";
import { ChatActivityGraph } from "../src/component/ChatActivityGraph";

/**
 * Navbar account menu, after Arihant Jain's Spectrum UI profile dropdown
 * (21st.dev): gradient identity header, chat-activity graph, icon menu
 * rows, red sign-out, and a footer row. The graph plots days Struct chats
 * were initiated, pulled from Supabase (see src/lib/chatActivity.ts) and
 * rendered as a GitHub-style heatmap.
 */
export default function AccountMenu({
  variant = "desktop",
}: { variant?: "desktop" | "mobile" } = {}) {
  const { user } = useAccount();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Close the dropdown on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Close on route change (derived state — same pattern as the navbar).
  const path = location.pathname;
  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) {
    setLastPath(path);
    if (open) setOpen(false);
  }

  if (!isSupabaseConfigured) return null;

  if (!user) {
    return (
      <button
        type="button"
        onClick={() => openAuthModal("sign-in")}
        className="inline-flex min-h-[2.45rem] items-center px-2.5 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
      >
        Sign in
      </button>
    );
  }

  const initial = (user.name || user.email || "A").charAt(0).toUpperCase();

  const menuRow =
    "flex min-h-[2.5rem] w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[0.84rem] text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-[var(--ink)]";

  const isMobile = variant === "mobile";

  return (
    <div ref={containerRef} className={isMobile ? "relative w-full basis-full" : "relative"}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={
          isMobile
            ? "flex min-h-[2.45rem] w-full items-center gap-2 rounded-[0.55rem] py-1 pl-1 pr-2 text-[0.82rem] font-medium text-[var(--ink-2)] transition-colors hover:bg-white/5"
            : "inline-flex min-h-[2.45rem] items-center gap-2 rounded-[0.55rem] py-1 pl-1 pr-2 text-[0.82rem] font-medium text-[var(--ink-2)] transition-colors hover:bg-white/5"
        }
      >
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt=""
            className="h-7 w-7 rounded-full bg-[var(--surface-2)] object-cover"
          />
        ) : (
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--surface-2)] text-[0.7rem] font-semibold text-[var(--ink-2)]">
            {initial}
          </span>
        )}
        <span className={isMobile ? "max-w-28 truncate" : "hidden max-w-28 truncate sm:block"}>
          {user.name}
        </span>
        <IoChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-current opacity-50 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Account"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={
              isMobile
                ? "relative mt-2 w-full origin-top overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[rgba(16,12,20,0.94)] text-left shadow-[var(--shadow-deep)] backdrop-blur-xl"
                : "absolute right-0 top-[calc(100%+0.5rem)] z-[9999] w-[min(360px,calc(100vw-2rem))] origin-top-right overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[rgba(16,12,20,0.94)] text-left shadow-[var(--shadow-deep)] backdrop-blur-xl"
            }
          >
            {/* Identity header — warm gradient panel, after the reference card. */}
            <div
              className="flex items-center gap-3 px-4 py-4"
            >
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt=""
                  className="h-11 w-11 shrink-0 rounded-full bg-[#f7f3ea] object-cover"
                />
              ) : (
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f7f3ea] text-[0.95rem] font-bold text-[#17121c]">
                  {initial}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="m-0 truncate text-[0.9rem] font-semibold leading-tight text-[#fff7ed]">
                  {user.name}
                </p>
                <span className="mt-0.5 block truncate text-[0.72rem] leading-tight text-white/70">
                  {user.email || user.provider}
                </span>
              </div>
              {/*For future uses if this app turns into a for profit one*/}
              {/* <span className="shrink-0 rounded-full bg-white/15 px-2 py-0.5 font-mono text-[0.6rem] font-medium uppercase tracking-[0.08em] text-white/90">
                {planLabel}
              </span> */}
            </div>

            {/* Chat-activity heatmap: chats initiated per day (Supabase). */}
            <div className=" px-4 py-3.5">
              <ChatActivityGraph userId={user.id} enabled={open} />
            </div>

            {/* Menu rows */}
            <div className="p-1.5">
              <Link
                role="menuitem"
                to="/account"
                onClick={() => setOpen(false)}
                className={menuRow}
              >
                <IoPersonCircleOutline aria-hidden="true" className="h-[1.1rem] w-[1.1rem] shrink-0" />
                <span>Your profile</span>
                <IoChevronForward aria-hidden="true" className="ml-auto h-3.5 w-3.5 opacity-40" />
              </Link>
              <Link
                role="menuitem"
                to="/documentation"
                onClick={() => setOpen(false)}
                className={menuRow}
              >
                <IoKeyOutline aria-hidden="true" className="h-[1.1rem] w-[1.1rem] shrink-0" />
                <span>Provider guide</span>
                <IoChevronForward aria-hidden="true" className="ml-auto h-3.5 w-3.5 opacity-40" />
              </Link>
              <Link
                role="menuitem"
                to="/downloads"
                onClick={() => setOpen(false)}
                className={menuRow}
              >
                <IoDownloadOutline aria-hidden="true" className="h-[1.1rem] w-[1.1rem] shrink-0" />
                <span>Downloads</span>
                <IoChevronForward aria-hidden="true" className="ml-auto h-3.5 w-3.5 opacity-40" />
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  void signOut();
                }}
                className="flex min-h-[2.5rem] w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[0.84rem] text-[#f87171] transition-colors hover:bg-white/5"
              >
                <IoLogOutOutline aria-hidden="true" className="h-[1.1rem] w-[1.1rem] shrink-0" />
                <span>Sign out</span>
              </button>
            </div>

            {/* Footer row */}
            <div className="">
              
              {/* <span className="font-mono text-[0.62rem] uppercase tracking-[0.08em] text-[var(--faint)]">
                {profile?.byokEnabled ? "BYOK" : planLabel}
              </span> */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
