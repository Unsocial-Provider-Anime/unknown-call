import { motion } from "motion/react";
import { Globe2, Plane } from "lucide-react";
import AnimatedCounter from "../AnimatedCounter";

interface InternationalSlideProps {
  firstDate: string;
  count: number;
}

export default function InternationalSlide({
  firstDate,
  count,
}: InternationalSlideProps) {
  const date = new Date(`${firstDate}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <div className="slide-content international-slide">
      <div className="slide-kicker">
        <Globe2 size={16} /> CROSS-BORDER MILESTONE
      </div>
      <p className="display-title">
        Your reach
        <br />
        is <span>global.</span>
      </p>
      <motion.div
        className="globe-wrap"
        initial={{ scale: 0, rotate: 40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", delay: 0.15 }}
      >
        <div className="globe-grid"><Globe2 size={82} strokeWidth={1.2} /></div>
        <motion.div
          className="orbit-plane"
          animate={{ rotate: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        >
          <Plane size={20} />
        </motion.div>
        <span className="country-tag">+86</span>
      </motion.div>
      <p className="international-first-call">
        Your first overseas call came on <b>{date}</b>.
      </p>
      <div className="international-stat">
        <strong><AnimatedCounter value={count} /></strong>
        <span>calls from +86 since then</span>
      </div>
      <p className="international-caption">Looks like you&apos;re getting popular.</p>
    </div>
  );
}
