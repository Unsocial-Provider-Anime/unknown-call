import { motion } from "motion/react";
import { CalendarDays } from "lucide-react";
import AnimatedCounter from "../AnimatedCounter";
import { monthNames } from "../../data/wrappedData";

interface PeakMonthSlideProps {
  month: number;
  count: number;
  monthlyCounts: Record<string, number>;
}

export default function PeakMonthSlide({
  month,
  count,
  monthlyCounts,
}: PeakMonthSlideProps) {
  const peak = Math.max(...Object.values(monthlyCounts));
  return (
    <div className="slide-content month-slide">
      <div className="slide-kicker">
        <CalendarDays size={16} /> BUSIEST MONTH
      </div>
      <p className="display-title">
        Welcome to
        <br />
        <span>peak season.</span>
      </p>
      <div className="month-callout">
        <div>
          <span className="tiny-label">YOUR PHONE WAS BUSIEST IN</span>
          <strong>{monthNames[month - 1]}</strong>
        </div>
        <div className="month-number">
          <AnimatedCounter value={count} />
          <small> calls</small>
        </div>
      </div>
      <div className="chart" aria-label="Monthly call counts">
        {Object.entries(monthlyCounts).map(([monthKey, value], index) => {
          const isPeak = Number(monthKey) === month;
          return (
            <div className="chart-column" key={monthKey}>
              <span className="chart-value">{value}</span>
              <motion.div
                className={`chart-bar${isPeak ? " chart-bar-peak" : ""}`}
                initial={{ height: 0 }}
                animate={{ height: `${Math.max((value / peak) * 100, 8)}%` }}
                transition={{
                  delay: 0.15 + index * 0.045,
                  duration: 0.55,
                  ease: "easeOut",
                }}
              />
              <span className={`chart-month${isPeak ? " chart-month-peak" : ""}`}>
                {monthNames[Number(monthKey) - 1].slice(0, 1)}
              </span>
            </div>
          );
        })}
      </div>
      <p className="chart-caption">A little quieter after August. A little.</p>
    </div>
  );
}
