"use client";
import React, { useEffect, useState } from "react";

interface TypingEffectProps {
  children: React.ReactNode;
  speed?: number;
  delay?: number;
  loop?: boolean;
}

export default function TypingEffect({
  children,
  speed = 80,
  delay = 1500,
  loop = false,
}: TypingEffectProps) {
  const textContent =
    typeof children === "string"
      ? children
      : (React.Children.toArray(children)
          .map((child) =>
            typeof child === "string"
              ? child
              : (child as any).props?.children || ""
          )
          .join("") as string);

  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentLength = displayText.length;

    if (!isDeleting && currentLength < textContent.length) {
      timer = setTimeout(() => {
        setDisplayText(textContent.slice(0, currentLength + 1));
      }, speed);
    } else if (!isDeleting && currentLength === textContent.length && loop) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && currentLength > 0) {
      timer = setTimeout(() => {
        setDisplayText(textContent.slice(0, currentLength - 1));
      }, speed / 2);
    } else if (isDeleting && currentLength === 0) {
      timer = setTimeout(() => setIsDeleting(false), 500);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, textContent, speed, delay, loop]);

  return (
    <span className="font-mono text-zinc-800 dark:text-zinc-100 whitespace-pre-wrap">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
}