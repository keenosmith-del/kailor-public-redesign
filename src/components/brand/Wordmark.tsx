import "./Wordmark.css";

interface WordmarkProps {
  size?: "hero" | "navigation";
}

export default function Wordmark({ size = "hero" }: WordmarkProps) {
  return (
    <span
      className={`wordmark wordmark--${size}`}
      role="img"
      aria-label="kailor."
    >
      <span className="wordmark__letters" aria-hidden="true">
        ka
        <span className="wordmark__i">
          <span className="wordmark__i-glyph">ı</span>
          <span className="wordmark__i-anchor" />
        </span>
        lor
        <span className="wordmark__period" />
      </span>
    </span>
  );
}
