import { useEffect, useRef } from "react";

function KineticGrid({
  background = "#080414",
  dotColor = "#ffffff",
  lineColor = "#8b5cf6",
  trailColor = "#22d3ee",
  spacing = 32,
  radius = 300,
  strength = 5,
  trail = true,
}) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);

  const mouseRef = useRef({
    x: -9999,
    y: -9999,
    active: false,
  });

  const trailRef = useRef([]);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;

    if (!host || !canvas) {
      return undefined;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return undefined;
    }

    const gap = Math.max(10, spacing);
    const attractionRadius = Math.max(50, radius);
    const pullStrength =
      (Math.max(1, Math.min(10, strength)) / 10) * 4;

    let width = 1;
    let height = 1;
    let columns = [];
    let dots = [];
    let animationFrameId = 0;

    const buildGrid = () => {
      const rectangle = host.getBoundingClientRect();

      width = Math.max(1, Math.floor(rectangle.width));
      height = Math.max(1, Math.floor(rectangle.height));

      const devicePixelRatio = window.devicePixelRatio || 1;

      canvas.width = Math.floor(width * devicePixelRatio);
      canvas.height = Math.floor(height * devicePixelRatio);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      context.setTransform(
        devicePixelRatio,
        0,
        0,
        devicePixelRatio,
        0,
        0
      );

      columns = [];
      dots = [];

      const numberOfColumns = Math.floor(width / gap) + 2;
      const numberOfRows = Math.floor(height / gap) + 2;

      for (
        let columnIndex = 0;
        columnIndex < numberOfColumns;
        columnIndex += 1
      ) {
        const column = [];

        for (
          let rowIndex = 0;
          rowIndex < numberOfRows;
          rowIndex += 1
        ) {
          const homeX = columnIndex * gap;
          const homeY = rowIndex * gap;

          const dot = {
            homeX,
            homeY,
            x: homeX,
            y: homeY,
            velocityX: 0,
            velocityY: 0,
          };

          column.push(dot);
          dots.push(dot);
        }

        columns.push(column);
      }
    };

    const updatePointerPosition = (clientX, clientY) => {
      const rectangle = host.getBoundingClientRect();

      const pointerX = clientX - rectangle.left;
      const pointerY = clientY - rectangle.top;

      mouseRef.current = {
        x: pointerX,
        y: pointerY,
        active: true,
      };

      const currentTime = performance.now();

      trailRef.current.push({
        x: pointerX,
        y: pointerY,
        time: currentTime,
      });

      if (trailRef.current.length > 70) {
        trailRef.current.shift();
      }
    };

    const handleMouseMove = (event) => {
      updatePointerPosition(event.clientX, event.clientY);
    };

    const handleMouseLeaveWindow = (event) => {
      if (!event.relatedTarget) {
        mouseRef.current = {
          x: -9999,
          y: -9999,
          active: false,
        };
      }
    };

    const handleTouchMove = (event) => {
      const touch = event.touches[0];

      if (touch) {
        updatePointerPosition(touch.clientX, touch.clientY);
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current = {
        x: -9999,
        y: -9999,
        active: false,
      };
    };

    const animate = () => {
      const mouse = mouseRef.current;

      context.clearRect(0, 0, width, height);

      for (const dot of dots) {
        let accelerationX = (dot.homeX - dot.x) * 0.08;
        let accelerationY = (dot.homeY - dot.y) * 0.08;

        if (mouse.active) {
          const distanceX = mouse.x - dot.x;
          const distanceY = mouse.y - dot.y;

          const distance = Math.sqrt(
            distanceX * distanceX + distanceY * distanceY
          );

          if (
            distance < attractionRadius &&
            distance > 0.001
          ) {
            const force =
              (1 - distance / attractionRadius) *
              pullStrength;

            accelerationX +=
              (distanceX / distance) * force;

            accelerationY +=
              (distanceY / distance) * force;
          }
        }

        dot.velocityX =
          (dot.velocityX + accelerationX) * 0.82;

        dot.velocityY =
          (dot.velocityY + accelerationY) * 0.82;

        dot.x += dot.velocityX;
        dot.y += dot.velocityY;
      }

      for (
        let columnIndex = 0;
        columnIndex < columns.length;
        columnIndex += 1
      ) {
        const column = columns[columnIndex];

        for (
          let rowIndex = 0;
          rowIndex < column.length;
          rowIndex += 1
        ) {
          const dot = column[rowIndex];
          const rightDot =
            columns[columnIndex + 1]?.[rowIndex];

          const bottomDot =
            columns[columnIndex]?.[rowIndex + 1];

          let proximity = 0;

          if (mouse.active) {
            const distance = Math.sqrt(
              (mouse.x - dot.x) ** 2 +
                (mouse.y - dot.y) ** 2
            );

            proximity = Math.max(
              0,
              1 - distance / attractionRadius
            );
          }

          context.globalAlpha =
            0.04 + proximity * 0.68;

          context.strokeStyle = lineColor;
          context.lineWidth =
            0.45 + proximity * 1.7;

          if (rightDot) {
            context.beginPath();
            context.moveTo(dot.x, dot.y);
            context.lineTo(rightDot.x, rightDot.y);
            context.stroke();
          }

          if (bottomDot) {
            context.beginPath();
            context.moveTo(dot.x, dot.y);
            context.lineTo(bottomDot.x, bottomDot.y);
            context.stroke();
          }
        }
      }

      for (const dot of dots) {
        let proximity = 0;

        if (mouse.active) {
          const distance = Math.sqrt(
            (mouse.x - dot.x) ** 2 +
              (mouse.y - dot.y) ** 2
          );

          proximity = Math.max(
            0,
            1 - distance / attractionRadius
          );
        }

        context.globalAlpha =
          0.18 + proximity * 0.82;

        context.fillStyle = dotColor;

        context.beginPath();

        context.arc(
          dot.x,
          dot.y,
          0.8 + proximity * 2.3,
          0,
          Math.PI * 2
        );

        context.fill();
      }

      if (trail) {
        const currentTime = performance.now();

        trailRef.current = trailRef.current.filter(
          (point) => currentTime - point.time < 300
        );

        const trailPoints = trailRef.current;

        context.lineCap = "round";
        context.lineJoin = "round";

        for (
          let index = 1;
          index < trailPoints.length;
          index += 1
        ) {
          const previousPoint = trailPoints[index - 1];
          const currentPoint = trailPoints[index];

          const age =
            currentTime - currentPoint.time;

          context.globalAlpha =
            Math.max(0, 1 - age / 300) * 0.9;

          context.strokeStyle = trailColor;
          context.lineWidth = 2;

          context.beginPath();

          context.moveTo(
            previousPoint.x,
            previousPoint.y
          );

          context.lineTo(
            currentPoint.x,
            currentPoint.y
          );

          context.stroke();
        }
      }

      context.globalAlpha = 1;

      animationFrameId =
        requestAnimationFrame(animate);
    };

    buildGrid();

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
    });

    resizeObserver.observe(host);

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    window.addEventListener(
      "mouseout",
      handleMouseLeaveWindow
    );

    window.addEventListener(
      "touchmove",
      handleTouchMove,
      { passive: true }
    );

    window.addEventListener(
      "touchend",
      handleTouchEnd
    );

    animationFrameId =
      requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();

      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      window.removeEventListener(
        "mouseout",
        handleMouseLeaveWindow
      );

      window.removeEventListener(
        "touchmove",
        handleTouchMove
      );

      window.removeEventListener(
        "touchend",
        handleTouchEnd
      );
    };
  }, [
    background,
    dotColor,
    lineColor,
    trailColor,
    spacing,
    radius,
    strength,
    trail,
  ]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

export default KineticGrid;