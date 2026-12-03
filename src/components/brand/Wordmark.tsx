import "./Wordmark.css";

interface WordmarkProps {
  size?: "hero" | "navigation";
}

export default function Wordmark({ size = "hero" }: WordmarkProps) {
  return (
    <span className={`wordmark wordmark--${size}`}>
      kailor<span className="wordmark__period">.</span>
    </span>
  );
}
