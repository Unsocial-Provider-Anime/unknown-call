import { useRef, useState } from "react";
import { motion } from "motion/react";
import { Download, LoaderCircle, RotateCcw, Share2 } from "lucide-react";
import { toPng } from "html-to-image";
import type { WrappedData } from "../../types/wrapped";
import { monthNames } from "../../data/wrappedData";

interface SummarySlideProps {
  data: WrappedData;
  onReplay: () => void;
}

export default function SummarySlide({ data, onReplay }: SummarySlideProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function saveImage() {
    if (!cardRef.current || saving) return;
    setSaving(true);
    setError("");
    try {
      const image = await toPng(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        filter: (node) =>
          !(node instanceof HTMLElement && node.matches(".summary-actions, .summary-hint, .export-error")),
      });
      const link = document.createElement("a");
      link.download = `unknown-call-wrapped-${data.year}.png`;
      link.href = image;
      link.click();
    } catch (reason) {
      console.error("Could not export the Wrapped summary image.", reason);
      setError("Image export failed. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const crossBorderDate = new Date(
    `${data.cross_border.first_date}T00:00:00Z`,
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="slide-content summary-slide" ref={cardRef}>
      <div className="summary-export">
        <div className="slide-kicker">
          <Share2 size={16} /> YOUR YEAR, RECAP'D
        </div>
        <p className="summary-title">
          You were
          <br />
          <span>very reachable.</span>
        </p>
        <span className="summary-year">{data.year} UNKNOWN CALL WRAPPED</span>
        <div className="summary-grid">
          <div className="summary-stat">
            <small>TOP CALLER</small>
            <b>+852 {data.top_prefix.prefix}</b>
            <span>{data.top_prefix.count} attempts</span>
          </div>
          <div className="summary-stat">
            <small>PEAK MONTH</small>
            <b>{monthNames[data.busiest_month.month - 1]}</b>
            <span>{data.busiest_month.count} calls</span>
          </div>
          <div className="summary-stat">
            <small>CALLER O'CLOCK</small>
            <b>{Math.round(data.chronotype.afternoon_percent)}% PM</b>
            <span>12:00 PM &amp; after</span>
          </div>
          <div className="summary-stat">
            <small>WEEKEND CALLS</small>
            <b>{data.weekend_calls}</b>
            <span>No days off</span>
          </div>
          <div className="summary-stat summary-stat-wide">
            <small>INTERNATIONAL REACH</small>
            <b>+86 · {data.cross_border.count} calls</b>
            <span>Since {crossBorderDate}</span>
          </div>
        </div>
        <div className="summary-signoff">YOU DIDN’T PICK UP. THEY DIDN’T GIVE UP.</div>
      </div>
      <div className="summary-actions">
        <button className="save-button" onClick={saveImage} disabled={saving}>
          {saving ? <LoaderCircle className="spin" size={18} /> : <Download size={18} />}
          {saving ? "Saving…" : "Save Image"}
        </button>
        <button className="replay-button" onClick={onReplay}>
          <RotateCcw size={17} /> Replay
        </button>
      </div>
      {error && <p className="export-error" role="alert">{error}</p>}
      <p className="summary-hint">Share the stats. Keep the callers guessing.</p>
      <motion.span
        className="summary-sparkle"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        ✳
      </motion.span>
    </div>
  );
}
