import { motion } from "motion/react";
import { CalendarOff, Sparkles } from "lucide-react";
import AnimatedCounter from "../AnimatedCounter";

export default function WeekendSlide({ count }: { count: number }) {
  return (
    <div className="slide-content weekend-slide">
      <div className="slide-kicker">
        <CalendarOff size={16} /> WEEKEND HUSTLE
      </div>
      <p className="display-title">
        Their grind
        <br />
        <span>doesn&apos;t quit.</span>
      </p>
      <motion.div
        className="weekend-number"
        initial={{ scale: 0.35, rotate: -10, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", delay: 0.18, stiffness: 130 }}
      >
        <AnimatedCounter value={count} />
        <span className="weekend-unit">calls</span>
      </motion.div>
      <motion.div
        className="weekend-days"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <span>SA</span><span className="weekend-active">SU</span>
      </motion.div>
      <div className="weekend-caption"><Sparkles size={17} /> No days off for them.</div>
      <p className="slide-foot">SATURDAY + SUNDAY, UNFORTUNATELY</p>
    </div>
  );
}
