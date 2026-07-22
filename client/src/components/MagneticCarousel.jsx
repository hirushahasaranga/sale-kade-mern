import { useEffect, useRef, useState } from "react";

const FALLBACK_IMAGE =
  "https://placehold.co/900x900/241b16/ff8b3d?text=Sale+Kade";

export default function MagneticCarousel({
  products = [],
  collapsedWidth = 74,
  hoverWidth = 176,
  collapsedHeight = 310,
  hoverHeight = 356,
  openSize = 440,
  gap = 12,
  influence = 210,
  blur = 2.5,
}) {
  const containerRef = useRef(null);
  const targetRef = useRef(products.map(() => 0));
  const currentRef = useRef(products.map(() => 0));
  const frameRef = useRef(0);
  const closeTimerRef = useRef(0);

  const [factors, setFactors] = useState(() =>
    products.map(() => 0)
  );

  const [openIndex, setOpenIndex] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const [isCompact, setIsCompact] = useState(
    typeof window !== "undefined"
      ? window.innerWidth <= 760
      : false
  );

  useEffect(() => {
    targetRef.current = products.map(() => 0);
    currentRef.current = products.map(() => 0);

    setFactors(products.map(() => 0));
    setOpenIndex(null);
    setIsClosing(false);
  }, [products]);

  useEffect(() => {
    function handleResize() {
      setIsCompact(window.innerWidth <= 760);
    }

    window.addEventListener("resize", handleResize, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );

      cancelAnimationFrame(frameRef.current);
      clearTimeout(closeTimerRef.current);
    };
  }, []);

  function startLoop() {
    if (frameRef.current) {
      return;
    }

    function step() {
      const target = targetRef.current;
      const current = currentRef.current;

      let moving = false;

      for (
        let index = 0;
        index < current.length;
        index += 1
      ) {
        const difference =
          (target[index] ?? 0) -
          (current[index] ?? 0);

        if (Math.abs(difference) > 0.0008) {
          current[index] += difference * 0.145;
          moving = true;
        } else {
          current[index] =
            target[index] ?? 0;
        }
      }

      setFactors([...current]);

      frameRef.current = moving
        ? requestAnimationFrame(step)
        : 0;
    }

    frameRef.current =
      requestAnimationFrame(step);
  }

  function updateTargets(clientX) {
    const container = containerRef.current;

    if (!container || products.length === 0) {
      return;
    }

    const rectangle =
      container.getBoundingClientRect();

    const pointerX =
      clientX - rectangle.left;

    const availableWidth = Math.max(
      280,
      rectangle.width - 12
    );

    const totalGap =
      Math.max(0, products.length - 1) * gap;

    const fittedCollapsedWidth = Math.min(
      collapsedWidth,
      Math.max(
        48,
        (availableWidth - totalGap) /
          products.length
      )
    );

    const totalBase =
      products.length *
        fittedCollapsedWidth +
      totalGap;

    const startX =
      (rectangle.width - totalBase) / 2;

    targetRef.current = products.map(
      (_, index) => {
        const center =
          startX +
          index *
            (fittedCollapsedWidth + gap) +
          fittedCollapsedWidth / 2;

        const distance = Math.abs(
          pointerX - center
        );

        const rawFactor = Math.max(
          0,
          1 - distance / influence
        );

        return (
          rawFactor *
          rawFactor *
          (3 - 2 * rawFactor)
        );
      }
    );

    startLoop();
  }

  function handlePointerMove(event) {
    if (
      isCompact ||
      openIndex !== null
    ) {
      return;
    }

    updateTargets(event.clientX);
  }

  function handlePointerLeave() {
    if (openIndex !== null) {
      return;
    }

    targetRef.current =
      products.map(() => 0);

    startLoop();
  }

  function closeProduct() {
    targetRef.current =
      products.map(() => 0);

    currentRef.current =
      products.map(() => 0);

    setFactors(products.map(() => 0));
    setIsClosing(true);
    setOpenIndex(null);

    clearTimeout(closeTimerRef.current);

    closeTimerRef.current =
      setTimeout(() => {
        setIsClosing(false);
      }, 440);
  }

  function getItemSize(index) {
    if (isCompact) {
      return {
        width: 236,
        height: 322,
      };
    }

    const containerWidth =
      containerRef.current?.clientWidth ||
      openSize;

    if (openIndex !== null) {
      if (openIndex === index) {
        const size = Math.min(
          openSize,
          Math.max(
            300,
            containerWidth - 28
          )
        );

        return {
          width: size,
          height: size,
        };
      }

      return {
        width: collapsedWidth,
        height: collapsedHeight,
      };
    }

    const factor = factors[index] ?? 0;

    return {
      width:
        collapsedWidth +
        (hoverWidth - collapsedWidth) *
          factor,

      height:
        collapsedHeight +
        (hoverHeight - collapsedHeight) *
          factor,
    };
  }

  if (products.length === 0) {
    return (
      <div className="carousel-empty">
        Add featured products from the admin
        dashboard.
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`magnetic-carousel ${
        isCompact ? "is-compact" : ""
      }`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <button
        type="button"
        className="carousel-backdrop"
        onClick={closeProduct}
        aria-label="Close selected product"
        style={{
          pointerEvents:
            openIndex !== null
              ? "auto"
              : "none",
        }}
      />

      {products.map((product, index) => {
        const size = getItemSize(index);

        const isOpen =
          openIndex === index;

        const isBlurred =
          openIndex !== null && !isOpen;

        return (
          <button
            type="button"
            key={product.id}
            className={`carousel-product ${
              isOpen ? "is-open" : ""
            }`}
            style={{
              width: `${size.width}px`,
              height: `${size.height}px`,

              filter: isBlurred
                ? `blur(${blur}px)`
                : "none",

              opacity: isBlurred
                ? 0.46
                : 1,

              zIndex: isOpen ? 4 : 2,

              transition:
                openIndex !== null ||
                isClosing
                  ? "width 420ms cubic-bezier(.2,.8,.2,1), height 420ms cubic-bezier(.2,.8,.2,1), filter 320ms ease, opacity 320ms ease"
                  : "none",
            }}
            onClick={(event) => {
              event.stopPropagation();

              if (isCompact) {
                return;
              }

              if (isOpen) {
                closeProduct();
              } else {
                setOpenIndex(index);
              }
            }}
            aria-label={`${product.name}. ${
              isOpen
                ? "Close preview"
                : "Open preview"
            }`}
          >
            <img
              src={product.image}
              alt=""
              loading="eager"
              onError={(event) => {
                event.currentTarget.src =
                  FALLBACK_IMAGE;
              }}
            />

            <span className="carousel-shine" />
            <span className="carousel-overlay" />

            <span className="carousel-product-info">
              <small>
                {product.category}
              </small>

              <strong>
                {product.name}
              </strong>

              <b>
                Rs.{" "}
                {Number(
                  product.price
                ).toLocaleString("en-LK")}
              </b>
            </span>
          </button>
        );
      })}
    </div>
  );
}