import { useCallback, useEffect, useMemo, useState } from "react";
import { GROUPS } from "./data.js";

export const WORK_SECONDS = 240;
export const DISCUSS_SECONDS = 120;

export const STEPS = GROUPS.flatMap((group) =>
  group.songs.flatMap((song, songIndex) => [
    {
      group: group.id,
      lens: group.lens,
      accent: group.accent,
      song,
      songIndex,
      phase: "Assess and post-edit",
      seconds: WORK_SECONDS,
    },
    {
      group: group.id,
      lens: group.lens,
      accent: group.accent,
      song,
      songIndex,
      phase: "Group discussion",
      seconds: DISCUSS_SECONDS,
    },
  ])
);

export const TOTAL_SECONDS = STEPS.reduce((sum, s) => sum + s.seconds, 0);

export function formatTime(total) {
  const safe = Math.max(0, Math.round(total));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function workStepIndex(groupId, songId) {
  return STEPS.findIndex(
    (s) =>
      s.group === groupId &&
      s.song.id === songId &&
      s.phase === "Assess and post-edit"
  );
}

export function useSession() {
  const [index, setIndex] = useState(0);
  const [remaining, setRemaining] = useState(STEPS[0].seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (remaining !== 0) return;
    if (index < STEPS.length - 1) {
      const next = index + 1;
      setIndex(next);
      setRemaining(STEPS[next].seconds);
    } else {
      setRunning(false);
    }
  }, [remaining, index]);

  const start = useCallback(() => {
    if (remaining === 0 && index === STEPS.length - 1) {
      setIndex(0);
      setRemaining(STEPS[0].seconds);
    }
    setRunning(true);
  }, [remaining, index]);

  const pause = useCallback(() => setRunning(false), []);

  const toggle = useCallback(() => {
    if (running) pause();
    else start();
  }, [running, pause, start]);

  const goTo = useCallback((next) => {
    const safe = Math.min(Math.max(next, 0), STEPS.length - 1);
    setIndex(safe);
    setRemaining(STEPS[safe].seconds);
  }, []);

  const reset = useCallback(() => {
    setIndex(0);
    setRemaining(STEPS[0].seconds);
    setRunning(false);
  }, []);

  const step = STEPS[index];
  const done = index === STEPS.length - 1 && remaining === 0;
  const elapsedBefore = useMemo(
    () => STEPS.slice(0, index).reduce((sum, s) => sum + s.seconds, 0),
    [index]
  );

  return {
    index,
    step,
    remaining,
    running,
    done,
    start,
    pause,
    toggle,
    goTo,
    next: () => goTo(index + 1),
    previous: () => goTo(index - 1),
    reset,
    percent: 1 - remaining / step.seconds,
    totalPercent: (elapsedBefore + (step.seconds - remaining)) / TOTAL_SECONDS,
  };
}
