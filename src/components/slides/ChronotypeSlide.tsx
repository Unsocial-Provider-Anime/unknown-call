import { motion } from "motion/react";
import { Sun, Sunset } from "lucide-react";

interface ChronotypeSlideProps {
  morningPercent: number;
  afternoonPercent: number;
  peakTime: string;
}

export default function ChronotypeSlide({
  morningPercent,
  afternoonPercent,
  peakTime,
}: ChronotypeSlideProps) {
  const morning = Math.round(morningPercent);
  const afternoon = Math.round(afternoonPercent);
  return (
    <div className="slide-content chrono-slide">
      <div className="slide-kicker">
        <Sun size={16} /> CALLER CHRONOTYPE
      </div>
      <p className="display-title">
        They&apos;re not
        <br />
        <span>early birds.</span>
      </p>
      <motion.div
        className="sun-orbit"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", delay: 0.15 }}
      >
        <div className="sun-core"><Sun size={42} /></div>
      </motion.div>
      <div className="chrono-legend">
        <div className="chrono-row">
          <span className="chrono-icon morning-icon"><Sun size={19} /></span>
          <div className="chrono-label">
            <b>Morning People</b>
            <small>Before 12:00 PM</small>
          </div>
          <strong>{morning}%</strong>
        </div>
        <div className="chrono-row">
          <span className="chrono-icon afternoon-icon"><Sunset size={19} /></span>
          <div className="chrono-label">
            <b>Afternoon People</b>
            <small>12:00 PM &amp; After</small>
          </div>
          <strong>{afternoon}%</strong>
        </div>
      </div>
      <p className="chrono-note">
        Your callers are <b>{peakTime.toLowerCase()} people.</b>
      </p>
    </div>
  );
}
