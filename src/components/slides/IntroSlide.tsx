import { motion } from "motion/react";
import { PhoneIncoming, Sparkles } from "lucide-react";

export default function IntroSlide({ year }: { year: number }) {
  return (
    <div className="slide-content intro-slide">
      <motion.div
        className="intro-stamp"
        initial={{ rotate: -12, scale: 0 }}
        animate={{ rotate: 8, scale: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
      >
        <PhoneIncoming size={25} strokeWidth={2.5} />
        <span>THEY CALLED</span>
      </motion.div>
      <div className="intro-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          THE YEAR IN UNSOLICITED
        </motion.p>
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", delay: 0.1 }}
        >
          Unknown
          <br />
          Call <span>Wrapped</span>
        </motion.h1>
        <motion.div
          className="year-mark"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.35, type: "spring" }}
        >
          {year}
        </motion.div>
        <motion.p
          className="intro-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          You didn&apos;t ask for these calls.
          <br />
          They called anyway.
        </motion.p>
      </div>
      <motion.div
        className="intro-sparkle"
        animate={{ rotate: [0, 20, -8, 0], scale: [1, 1.15, 0.9, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Sparkles size={42} />
      </motion.div>
      <div className="slide-foot">A YEAR YOU DIDN&apos;T PICK UP</div>
    </div>
  );
}
