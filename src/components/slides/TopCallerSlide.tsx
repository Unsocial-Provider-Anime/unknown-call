import { motion } from "motion/react";
import { AudioLines, Radio } from "lucide-react";
import AnimatedCounter from "../AnimatedCounter";

interface TopCallerSlideProps {
  prefix: string;
  count: number;
}

export default function TopCallerSlide({ prefix, count }: TopCallerSlideProps) {
  return (
    <div className="slide-content caller-slide">
      <div className="slide-kicker">
        <Radio size={16} /> MOST PERSISTENT CALLER
      </div>
      <motion.p
        className="display-title"
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        You had a
        <br />
        <span>Top Fan.</span>
      </motion.p>
      <motion.div
        className="caller-id"
        initial={{ rotate: 8, scale: 0.7, opacity: 0 }}
        animate={{ rotate: -4, scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <div className="caller-id-top">
          <span>UNKNOWN CALLER</span>
          <AudioLines size={17} />
        </div>
        <div className="caller-number">
          +852 <b>{prefix}</b>
        </div>
        <div className="caller-id-bottom">
          <span>probably not a fan</span>
          <span>••••</span>
        </div>
      </motion.div>
      <div className="caller-stat">
        <strong><AnimatedCounter value={count} /></strong>
        <span>attempts to get your attention</span>
      </div>
      <p className="slide-foot">THEY REALLY THOUGHT YOU&apos;D ANSWER</p>
    </div>
  );
}
