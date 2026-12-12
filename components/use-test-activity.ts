"use client";

// Records test activity while a pool test is being answered and sends it to the server in small
// batches (lib/pools/activity.ts): leaving the page (tab/window switch, minimise) and for how long,
// copy / cut / paste, right-click, and screenshot keys the browser can see (Print Screen,
// Cmd+Shift+3/4/5). Tools like Win+Shift+S or a phone camera are invisible to a web page.

import { useCallback, useEffect, useRef } from "react";
import { recordTestActivity, type ActivityDelta, type ActivityEvent } from "@/lib/pools/activity";

const FLUSH_MS = 5000;

const blank = (): ActivityDelta => ({ left: 0, awayMs: 0, copy: 0, cut: 0, paste: 0, rightClick: 0, screenshot: 0, events: [] });

export function useTestActivity(sessionId: string | null) {
  const pending = useRef<ActivityDelta>(blank());
  const awaySince = useRef<number | null>(null);
  const dirty = useRef(false);

  const flush = useCallback(async () => {
    if (!sessionId || !dirty.current) return;
    const delta = pending.current;
    pending.current = blank();
    dirty.current = false;
    await recordTestActivity(sessionId, delta).catch(() => {});
  }, [sessionId]);

  useEffect(() => {
    if (!sessionId) return;
    const add = (type: ActivityEvent["type"], extra?: Partial<ActivityEvent>) => {
      pending.current.events.push({ t: new Date().toISOString(), type, ...extra });
      dirty.current = true;
    };

    // Away = the page is hidden or the window lost focus; back = visible and focused again.
    const goAway = () => {
      if (awaySince.current !== null) return;
      awaySince.current = Date.now();
      pending.current.left++;
      add("left");
      void flush(); // send straight away: they may not come back
    };
    const comeBack = () => {
      if (awaySince.current === null || document.visibilityState !== "visible" || !document.hasFocus()) return;
      const ms = Date.now() - awaySince.current;
      awaySince.current = null;
      pending.current.awayMs += ms;
      add("back", { ms });
    };
    const onVisibility = () => (document.visibilityState === "hidden" ? goAway() : comeBack());
    const onCopy = () => { pending.current.copy++; add("copy"); };
    const onCut = () => { pending.current.cut++; add("cut"); };
    const onPaste = () => { pending.current.paste++; add("paste"); };
    const onContext = () => { pending.current.rightClick++; add("rightClick"); };
    const shot = () => { pending.current.screenshot++; add("screenshot"); };
    // Print Screen often only reaches the page on key-up; Cmd+Shift+3/4/5 on key-down. One each, no doubles.
    const onKeyUp = (e: KeyboardEvent) => { if (e.key === "PrintScreen") shot(); };
    const onKeyDown = (e: KeyboardEvent) => { if (e.metaKey && e.shiftKey && ["Digit3", "Digit4", "Digit5"].includes(e.code)) shot(); };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", goAway);
    window.addEventListener("focus", comeBack);
    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCut);
    document.addEventListener("paste", onPaste);
    document.addEventListener("contextmenu", onContext);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("keydown", onKeyDown);
    const timer = window.setInterval(() => void flush(), FLUSH_MS);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", goAway);
      window.removeEventListener("focus", comeBack);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCut);
      document.removeEventListener("paste", onPaste);
      document.removeEventListener("contextmenu", onContext);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("keydown", onKeyDown);
      window.clearInterval(timer);
      void flush();
    };
  }, [sessionId, flush]);

  return { flush };
}
