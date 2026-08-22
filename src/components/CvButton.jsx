import { Download } from "lucide-react";
import { portfolio } from "../data/portfolio";

export default function CvButton({ className = "button button-secondary" }) {
  if (portfolio.cv.available) {
    return (
      <a className={className} href={portfolio.cv.file} download>
        <Download size={17} aria-hidden="true" />
        Download CV
      </a>
    );
  }

  return (
    <button
      className={`${className} is-disabled`}
      type="button"
      disabled
      title="CV sedang diperbarui"
      aria-label="Download CV — CV sedang diperbarui"
    >
      <Download size={17} aria-hidden="true" />
      Download CV
    </button>
  );
}
