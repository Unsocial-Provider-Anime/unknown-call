import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pause, Play } from "lucide-react";
import type { WrappedData } from "../types/wrapped";
import IntroSlide from "./slides/IntroSlide";
import TopCallerSlide from "./slides/TopCallerSlide";
import PeakMonthSlide from "./slides/PeakMonthSlide";
import ChronotypeSlide from "./slides/ChronotypeSlide";
import WeekendSlide from "./slides/WeekendSlide";
import InternationalSlide from "./slides/InternationalSlide";
import SummarySlide from "./slides/SummarySlide";

const SLIDE_DURATION = 5500;
const FINAL_SLIDE = 6;

interface StoryPlayerProps {
  data: WrappedData;
}

export default function StoryPlayer({ data }: StoryPlayerProps) {
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const elapsedRef = useRef(0);
  const pointerStart = useRef<{ x: number; y: number; time: number } | null>(null);

  const goTo = useCallback((next: number) => {
    const target = Math.max(0, Math.min(FINAL_SLIDE, next));
    if (target === index) return;
    setIndex(target);
    elapsedRef.current = 0;
    setElapsed(0);
  }, [index]);

  const replay = useCallback(() => {
    goTo(0);
    setPaused(false);
  }, [goTo]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      const nextElapsed = elapsedRef.current + 50;
      if (nextElapsed >= SLIDE_DURATION) {
        if (index < FINAL_SLIDE) {
          goTo(index + 1);
        } else {
          elapsedRef.current = SLIDE_DURATION;
          setElapsed(SLIDE_DURATION);
          setPaused(true);
        }
      } else {
        elapsedRef.current = nextElapsed;
        setElapsed(nextElapsed);
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [goTo, index, paused]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("button, a, input, textarea, select")) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.code === "Space") {
        event.preventDefault();
        setPaused((current) => !current);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, index]);

  function onPointerDown(event: ReactPointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
      time: Date.now(),
    };
    setPaused(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerUp(event: ReactPointerEvent<HTMLElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const duration = Date.now() - start.time;
    if (duration < 220 && Math.abs(dx) < 12 && Math.abs(dy) < 12) {
      const bounds = event.currentTarget.getBoundingClientRect();
      goTo(index + (event.clientX - bounds.left < bounds.width * 0.3 ? -1 : 1));
      setPaused(false);
    }
  }

  function onPointerCancel() {
    pointerStart.current = null;
    setPaused(false);
  }

  const slides = [
    <IntroSlide key="intro" year={data.year} />,
    <TopCallerSlide key="caller" prefix={data.top_prefix.prefix} count={data.top_prefix.count} />,
    <PeakMonthSlide
      key="month"
      month={data.busiest_month.month}
      count={data.busiest_month.count}
      monthlyCounts={data.busiest_month.monthly_counts}
    />,
    <ChronotypeSlide
      key="chronotype"
      morningPercent={data.chronotype.morning_percent}
      afternoonPercent={data.chronotype.afternoon_percent}
      peakTime={data.chronotype.peak_time}
    />,
    <WeekendSlide key="weekend" count={data.weekend_calls} />,
    <InternationalSlide
      key="international"
      firstDate={data.cross_border.first_date}
      count={data.cross_border.count}
    />,
    <SummarySlide key="summary" data={data} onReplay={replay} />,
  ];

  return (
    <main className="story-shell">
      <section
        className="story-card"
        aria-label={`Unknown Call Wrapped slide ${index + 1} of 7`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        <div className="story-progress" aria-label={`Slide ${index + 1} of 7`}>
          {slides.map((_, segment) => (
            <div className="progress-track" key={segment}>
              <div
                className="progress-fill"
                style={{
                  width:
                    segment < index
                      ? "100%"
                      : segment === index
                        ? `${(elapsed / SLIDE_DURATION) * 100}%`
                        : "0%",
                  transition: segment === index && !paused ? "width 50ms linear" : "none",
                }}
              />
            </div>
          ))}
        </div>
        <button
          className="pause-toggle"
          onClick={() => setPaused((current) => !current)}
          aria-label={paused ? "Resume story" : "Pause story"}
        >
          {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            className={`story-slide slide-${index}`}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.08}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 48) {
                goTo(index + (info.offset.x < 0 ? 1 : -1));
              }
              setPaused(false);
            }}
            initial={{ opacity: 0, x: 34, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -28, scale: 0.98 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            {slides[index]}
          </motion.div>
        </AnimatePresence>
        {paused && index < FINAL_SLIDE && (
          <div className="paused-indicator"><Play size={12} fill="currentColor" /> PAUSED</div>
        )}
      </section>
      <p className="desktop-hint">← → to navigate <span>·</span> Space to pause</p>
    </main>
  );
}
