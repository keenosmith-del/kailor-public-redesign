import { useEffect, useMemo, useState } from "react";

import "./StreamedText.css";

interface StreamedTextProps {
  text: string;
  initialDelay?: number;
  characterDelay?: number;
  animate?: boolean;
  onComplete?: () => void;
}

export default function StreamedText({
  text,
  initialDelay = 600,
  characterDelay = 55,
  animate = true,
  onComplete,
}: StreamedTextProps) {
  const characters = useMemo(() => Array.from(text), [text]);

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (!animate) {
      return;
    }

    let count = 0;
    let timer: number;

    function streamNextCharacter() {
      count += 1;

      setVisibleCount(count);

      if (count < characters.length) {
        timer = window.setTimeout(streamNextCharacter, characterDelay);
      } else {
        onComplete?.();
      }
    }

    timer = window.setTimeout(
      streamNextCharacter,
      initialDelay + characterDelay,
    );

    return () => {
      window.clearTimeout(timer);
    };
  }, [characters, initialDelay, characterDelay, animate, onComplete]);

  if (!animate) {
    return <span>{text}</span>;
  }

  return (
    <span className="streamed-text">
      <span className="streamed-text__reserve">{text}</span>

      <span className="streamed-text__visible" aria-hidden="true">
        {characters.slice(0, visibleCount).join("")}
      </span>
    </span>
  );
}
