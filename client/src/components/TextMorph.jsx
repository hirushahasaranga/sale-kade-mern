import { useId, useMemo } from "react";

function mapEaseToCSS(ease) {
  if (Array.isArray(ease) && ease.length === 4) {
    return `cubic-bezier(${ease.join(",")})`;
  }

  switch (ease) {
    case "linear":
      return "linear";

    case "easeIn":
      return "ease-in";

    case "easeOut":
      return "ease-out";

    case "circIn":
      return "cubic-bezier(0.6, 0.04, 0.98, 0.335)";

    case "circOut":
      return "cubic-bezier(0.075, 0.82, 0.165, 1)";

    case "circInOut":
      return "cubic-bezier(0.785, 0.135, 0.15, 0.86)";

    case "backIn":
      return "cubic-bezier(0.6, -0.28, 0.735, 0.045)";

    case "backOut":
      return "cubic-bezier(0.175, 0.885, 0.32, 1.275)";

    case "backInOut":
      return "cubic-bezier(0.68, -0.55, 0.265, 1.55)";

    default:
      return "ease-in-out";
  }
}

export default function TextMorph({
  words = ["Sale Kade."],
  color = "#ff6b00",
  transition = {
    duration: 0.8,
    delay: 1.8,
    ease: "easeInOut",
  },
  font = {},
  tag = "div",
  className = "",
}) {
  const wordList = useMemo(() => {
    if (Array.isArray(words)) {
      return words.map((word) => String(word).trim()).filter(Boolean);
    }

    return String(words)
      .split(/\r?\n|,/)
      .map((word) => word.trim())
      .filter(Boolean);
  }, [words]);

  const rawId = useId();
  const safeId = rawId.replace(/:/g, "");

  const filterId = `sale-kade-filter-${safeId}`;
  const animationName = `sale-kade-morph-${safeId}`;

  const morphDuration = Math.max(
    0.1,
    transition?.duration ?? 0.8
  );

  const holdDuration = Math.max(
    0,
    transition?.delay ?? 1.8
  );

  const easing = mapEaseToCSS(
    transition?.ease ?? "easeInOut"
  );

  const wordCount = Math.max(1, wordList.length);
  const slotDuration = morphDuration + holdDuration;
  const completeCycle = slotDuration * wordCount;

  const getPercentage = (seconds) => {
    return Math.min(
      100,
      (seconds / completeCycle) * 100
    ).toFixed(4);
  };

  const morphInPercentage = getPercentage(morphDuration);

  const holdPercentage = getPercentage(
    morphDuration + holdDuration
  );

  const morphOutPercentage = getPercentage(
    morphDuration * 2 + holdDuration
  );

  const keyframes = `
    @keyframes ${animationName} {
      0% {
        opacity: 0;
        filter: blur(18px);
        transform: translateY(14px) scale(0.92);
      }

      ${morphInPercentage}% {
        opacity: 1;
        filter: blur(0px);
        transform: translateY(0px) scale(1);
      }

      ${holdPercentage}% {
        opacity: 1;
        filter: blur(0px);
        transform: translateY(0px) scale(1);
      }

      ${morphOutPercentage}%, 100% {
        opacity: 0;
        filter: blur(18px);
        transform: translateY(-14px) scale(1.08);
      }
    }
  `;

  const textAlign = font?.textAlign ?? "left";

  const justifyContent =
    textAlign === "right"
      ? "flex-end"
      : textAlign === "center"
        ? "center"
        : "flex-start";

  const fontStyle = {
    fontFamily: font?.fontFamily ?? "inherit",
    fontSize: font?.fontSize ?? "inherit",
    fontWeight: font?.fontWeight ?? 800,
    lineHeight: font?.lineHeight ?? 1.08,
    letterSpacing: font?.letterSpacing ?? "-0.04em",
    textAlign,
  };

  const longestWord = wordList.reduce(
    (longest, currentWord) =>
      currentWord.length > longest.length
        ? currentWord
        : longest,
    ""
  );

  const Tag = tag;

  return (
    <Tag
      className={`text-morph ${className}`}
      style={{
        position: "relative",
        width: "100%",
        display: "block",
        overflow: "visible",
        userSelect: "none",
        ...fontStyle,
      }}
    >
      <style>{keyframes}</style>

      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{
          position: "absolute",
          pointerEvents: "none",
        }}
      >
        <defs>
          <filter id={filterId}>
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 22 -8
              "
              result="goo"
            />

            <feComposite
              in="SourceGraphic"
              in2="goo"
              operator="atop"
            />
          </filter>
        </defs>
      </svg>

      <div
        style={{
          position: "relative",
          width: "100%",
          minHeight: "1.15em",
          filter: `url(#${filterId})`,
        }}
      >
        <span
          aria-hidden="true"
          style={{
            display: "block",
            width: "100%",
            visibility: "hidden",
            whiteSpace: "normal",
          }}
        >
          {longestWord || " "}
        </span>

        {wordList.map((word, index) => (
          <span
            key={`${word}-${index}`}
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent,
              color,
              opacity: 0,
              whiteSpace: "normal",
              animation: `
                ${animationName}
                ${completeCycle}s
                ${(slotDuration * index).toFixed(3)}s
                infinite
                ${easing}
              `,
              willChange:
                "opacity, filter, transform",
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </Tag>
  );
}