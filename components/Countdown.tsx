"use client";

import React, { useEffect, useState } from "react";
import TornEdge from "./TornEdge";
import { HeartOrnament } from "./Icons";

interface CountdownProps {
  targetDate?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(targetDateStr: string): TimeLeft {
  const target = new Date(targetDateStr).getTime();
  const now = Date.now();
  const difference = target - now;

  if (difference <= 0 || Number.isNaN(difference)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
}

export default function Countdown({ targetDate = "2027-02-11T00:00:00+05:30" }: CountdownProps) {
  // Start with null so SSR and initial client hydration match identically,
  // avoiding stale build-time values getting stuck in the DOM after hydration.
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const syncTime = () => {
      const next = getTimeRemaining(targetDate);
      setTimeLeft((prev) => {
        if (
          prev &&
          prev.days === next.days &&
          prev.hours === next.hours &&
          prev.minutes === next.minutes &&
          prev.seconds === next.seconds
        ) {
          return prev;
        }
        return next;
      });
    };

    syncTime();
    const interval = setInterval(syncTime, 250);

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        syncTime();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityOrFocus);
    window.addEventListener("focus", syncTime);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
      window.removeEventListener("focus", syncTime);
    };
  }, [targetDate]);

  return (
    <div
      translate="no"
      className="notranslate relative w-full my-6 select-none overflow-hidden burgundy-texture py-7 px-4 text-center text-white shadow-inner"
    >
      {/* Top Torn Paper Edge: white card paper tearing down into burgundy */}
      <TornEdge direction="top" fill="#FAF8F5" className="absolute top-0 inset-x-0" />

      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)] pointer-events-none" />

      <p
        translate="no"
        className="notranslate text-[11px] font-sans font-light tracking-[0.45em] text-white/90 uppercase mb-4 relative z-10"
      >
        COUNTDOWN
      </p>

      {/* 4 Columns for Days, Hours, Minutes, Seconds - remounts cleanly when live client clock attaches */}
      <div
        key={timeLeft ? "live" : "ssr"}
        translate="no"
        className="notranslate grid grid-cols-4 gap-1 max-w-[320px] mx-auto text-center items-center relative z-10"
      >
        <div className="flex flex-col items-center" translate="no">
          <span
            translate="no"
            className="notranslate tabular-nums font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white drop-shadow-sm"
          >
            {timeLeft ? timeLeft.days : "--"}
          </span>
          <span
            translate="no"
            className="notranslate text-[9px] sm:text-[10px] tracking-[0.2em] font-sans text-white/80 uppercase mt-1"
          >
            DAYS
          </span>
        </div>

        <div className="flex flex-col items-center" translate="no">
          <span
            translate="no"
            className="notranslate tabular-nums font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white drop-shadow-sm"
          >
            {timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--"}
          </span>
          <span
            translate="no"
            className="notranslate text-[9px] sm:text-[10px] tracking-[0.2em] font-sans text-white/80 uppercase mt-1"
          >
            HOURS
          </span>
        </div>

        <div className="flex flex-col items-center" translate="no">
          <span
            translate="no"
            className="notranslate tabular-nums font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white drop-shadow-sm"
          >
            {timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--"}
          </span>
          <span
            translate="no"
            className="notranslate text-[9px] sm:text-[10px] tracking-[0.2em] font-sans text-white/80 uppercase mt-1"
          >
            MINUTES
          </span>
        </div>

        <div className="flex flex-col items-center" translate="no">
          <span
            translate="no"
            className="notranslate tabular-nums font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white drop-shadow-sm"
          >
            {timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--"}
          </span>
          <span
            translate="no"
            className="notranslate text-[9px] sm:text-[10px] tracking-[0.2em] font-sans text-white/80 uppercase mt-1"
          >
            SECONDS
          </span>
        </div>
      </div>

      {/* Heart Divider Line */}
      <div className="mt-4 relative z-10">
        <HeartOrnament className="my-1" light />
      </div>

      {/* Bottom Torn Paper Edge: white card paper tearing up into burgundy */}
      <TornEdge direction="bottom" fill="#FAF8F5" className="absolute bottom-0 inset-x-0" />
    </div>
  );
}
