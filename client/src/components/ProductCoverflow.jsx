import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import "./ProductCoverflow.css";

const products = [
  {
    id: 1,
    name: "Plastic Storage Basket",
    category: "Plastic Items",
    price: "Rs. 1,250",
    stock: "Available",
    image: "/products/plastic-basket.jpg",
  },
  {
    id: 2,
    name: "Electric Kettle",
    category: "Electrical Goods",
    price: "Rs. 4,500",
    stock: "Available",
    image: "/products/electric-kettle.jpg",
  },
  {
    id: 3,
    name: "Children's Toy Car",
    category: "Toys",
    price: "Rs. 1,800",
    stock: "Low Stock",
    image: "/products/toy-car.jpg",
  },
  {
    id: 4,
    name: "Plastic Chair",
    category: "Plastic Items",
    price: "Rs. 2,200",
    stock: "Available",
    image: "/products/plastic-chair.jpg",
  },
  {
    id: 5,
    name: "LED Table Lamp",
    category: "Electrical Goods",
    price: "Rs. 2,950",
    stock: "Available",
    image: "/products/table-lamp.jpg",
  },
];

function calculateRelativePosition(
  itemIndex,
  activeIndex,
  totalItems
) {
  let relativePosition = itemIndex - activeIndex;

  if (relativePosition > totalItems / 2) {
    relativePosition -= totalItems;
  }

  if (relativePosition < -totalItems / 2) {
    relativePosition += totalItems;
  }

  return relativePosition;
}

function ProductCoverflow() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const [containerWidth, setContainerWidth] =
    useState(1000);

  const galleryRef = useRef(null);

  const totalProducts = products.length;

  const moveSlide = useCallback(
    (direction) => {
      setActiveIndex((currentIndex) => {
        return (
          (currentIndex +
            direction +
            totalProducts) %
          totalProducts
        );
      });
    },
    [totalProducts]
  );

  useEffect(() => {
    const gallery = galleryRef.current;

    if (!gallery) {
      return undefined;
    }

    const resizeObserver = new ResizeObserver(
      (entries) => {
        const width =
          entries[0]?.contentRect.width;

        if (width) {
          setContainerWidth(width);
        }
      }
    );

    resizeObserver.observe(gallery);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const autoplayTimer = window.setInterval(
      () => {
        moveSlide(1);
      },
      3500
    );

    return () => {
      window.clearInterval(autoplayTimer);
    };
  }, [moveSlide]);

  const handleKeyboard = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveSlide(1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveSlide(-1);
    }
  };

  let horizontalSpacing = 220;

  if (containerWidth < 900) {
    horizontalSpacing = 170;
  }

  if (containerWidth < 600) {
    horizontalSpacing = 115;
  }

  return (
    <section className="product-coverflow-panel">
      <div className="coverflow-heading">
        <div>
          <p className="coverflow-label">
            FEATURED INVENTORY
          </p>

          <h3>Product Showcase</h3>

          <p className="coverflow-description">
            Click a product or use the arrow
            controls to explore Sale Kade items.
          </p>
        </div>

        <button
          type="button"
          className="coverflow-view-button"
        >
          View All Products
        </button>
      </div>

      <div
        ref={galleryRef}
        className="coverflow-gallery"
        role="region"
        aria-label="Featured products"
        tabIndex={0}
        onKeyDown={handleKeyboard}
      >
        <div className="coverflow-light light-left" />
        <div className="coverflow-light light-right" />

        <div className="coverflow-stage">
          {products.map((product, index) => {
            const relativePosition =
              calculateRelativePosition(
                index,
                activeIndex,
                totalProducts
              );

            const absolutePosition = Math.abs(
              relativePosition
            );

            const isActive =
              relativePosition === 0;

            const isVisible =
              absolutePosition <= 2;

            const translateX =
              relativePosition *
              horizontalSpacing;

            const translateZ =
              -absolutePosition * 220;

            const rotateY =
              relativePosition * -16;

            const rotateZ =
              relativePosition * 3;

            const scale = Math.max(
              0.66,
              1 - absolutePosition * 0.14
            );

            const opacity =
              absolutePosition === 0
                ? 1
                : absolutePosition === 1
                  ? 0.72
                  : 0.35;

            const cardStyle = {
              "--coverflow-x": `${translateX}px`,
              "--coverflow-z": `${translateZ}px`,
              "--coverflow-rotate-y": `${rotateY}deg`,
              "--coverflow-rotate-z": `${rotateZ}deg`,
              "--coverflow-scale": scale,
              "--coverflow-opacity": isVisible
                ? opacity
                : 0,
              "--coverflow-z-index":
                10 - absolutePosition,
            };

            const handleCardClick = () => {
              if (isActive) {
                moveSlide(1);
              } else {
                setActiveIndex(index);
              }
            };

            return (
              <article
                key={product.id}
                className={
                  isActive
                    ? "coverflow-card active-card"
                    : "coverflow-card"
                }
                style={cardStyle}
                onClick={handleCardClick}
                aria-hidden={!isVisible}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  draggable="false"
                  className="coverflow-product-image"
                />

                <div className="coverflow-image-shade" />

                <div className="coverflow-card-top">
                  <span className="coverflow-category">
                    {product.category}
                  </span>

                  <span
                    className={
                      product.stock ===
                      "Available"
                        ? "coverflow-stock available-stock"
                        : "coverflow-stock low-stock-badge"
                    }
                  >
                    {product.stock}
                  </span>
                </div>

                <div className="coverflow-product-information">
                  <p>SALE KADE</p>

                  <h4>{product.name}</h4>

                  <div className="coverflow-price-row">
                    <strong>{product.price}</strong>

                    <span>
                      {isActive
                        ? "Featured Item"
                        : "Click to view"}
                    </span>
                  </div>
                </div>

                {isActive && (
                  <div className="active-card-border" />
                )}
              </article>
            );
          })}
        </div>

        <div className="coverflow-controls">
          <button
            type="button"
            className="coverflow-arrow"
            onClick={() => moveSlide(-1)}
            aria-label="Previous product"
          >
            ←
          </button>

          <div className="coverflow-indicators">
            {products.map((product, index) => (
              <button
                type="button"
                key={product.id}
                aria-label={`Show ${product.name}`}
                className={
                  index === activeIndex
                    ? "coverflow-dot active-dot"
                    : "coverflow-dot"
                }
                onClick={() =>
                  setActiveIndex(index)
                }
              />
            ))}
          </div>

          <button
            type="button"
            className="coverflow-arrow"
            onClick={() => moveSlide(1)}
            aria-label="Next product"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductCoverflow;