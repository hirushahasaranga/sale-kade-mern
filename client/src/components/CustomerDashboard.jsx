import { useMemo, useState } from "react";
import MagneticCarousel from "./MagneticCarousel";
import { formatPrice } from "../data/products";

const FALLBACK_IMAGE =
  "https://placehold.co/900x700/fff1e7/ff6a00?text=Sale+Kade";

export default function CustomerDashboard({
  products,
  cartCount,
  onAddToCart,
  onOpenAdmin,
}) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ];
  }, [products]);

  const featuredProducts = useMemo(() => {
    const featured = products.filter(
      (product) => product.featured
    );

    return (
      featured.length ? featured : products
    ).slice(0, 7);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category ===
          selectedCategory;

      const searchableText = `
        ${product.name}
        ${product.category}
        ${product.description || ""}
      `.toLowerCase();

      return (
        matchesCategory &&
        (!query ||
          searchableText.includes(query))
      );
    });
  }, [
    products,
    search,
    selectedCategory,
  ]);

  return (
    <div className="customer-page">
      <header className="site-header">
        <a
          className="brand"
          href="#home"
          aria-label="Sale Kade home"
        >
          <span className="brand-mark">
            S
          </span>

          <span className="brand-copy">
            <strong>Sale Kade</strong>
            <small>
              Everything you need
            </small>
          </span>
        </a>

        <nav
          className="desktop-nav"
          aria-label="Main navigation"
        >
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#offers">Offers</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="button button-ghost admin-shortcut"
            onClick={onOpenAdmin}
          >
            Admin Dashboard
          </button>

          <button
            className="button button-primary cart-button"
            type="button"
          >
            Cart
            <span>{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section
          className="hero"
          id="home"
        >
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />

          <div className="hero-copy">
            <span className="eyebrow">
              NEW SHOPPING EXPERIENCE
            </span>

            <h1>
              Discover goods you will{" "}
              <em>love.</em>
            </h1>

            <p>
              Browse colourful everyday
              products, fresh arrivals and
              special offers from Sale Kade.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary button-large"
                href="#products"
              >
                Shop now
              </a>

              <a
                className="button button-ghost button-large"
                href="#offers"
              >
                View offers
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>
                  {products.length}+
                </strong>

                <span>Products</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Shopping</span>
              </div>

              <div>
                <strong>Fast</strong>
                <span>Delivery</span>
              </div>
            </div>
          </div>

          <div className="showcase-card">
            <div className="showcase-header">
              <div>
                <span>Featured goods</span>

                <h2>
                  Move your cursor across the
                  collection
                </h2>
              </div>

              <span className="live-pill">
                Live collection
              </span>
            </div>

            <MagneticCarousel
              products={featuredProducts}
            />
          </div>
        </section>

        <section
          className="catalog-controls"
          aria-label="Product filters"
        >
          <label className="search-field">
            <span aria-hidden="true">
              ⌕
            </span>

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search products, categories or offers..."
            />
          </label>

          <div className="category-pills">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  selectedCategory ===
                  category
                    ? "is-active"
                    : ""
                }
                onClick={() =>
                  setSelectedCategory(
                    category
                  )
                }
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        <section
          className="products-section"
          id="products"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                POPULAR GOODS
              </span>

              <h2>
                Shop our latest products
              </h2>
            </div>

            <p>
              {filteredProducts.length}{" "}
              product
              {filteredProducts.length === 1
                ? ""
                : "s"}{" "}
              found
            </p>
          </div>

          {filteredProducts.length ? (
            <div className="product-grid">
              {filteredProducts.map(
                (product) => {
                  const currentPrice =
                    Number(
                      product.price || 0
                    );

                  const oldPrice =
                    Number(
                      product.oldPrice || 0
                    );

                  const discount =
                    oldPrice >
                      currentPrice &&
                    oldPrice > 0
                      ? Math.round(
                          ((oldPrice -
                            currentPrice) /
                            oldPrice) *
                            100
                        )
                      : 0;

                  const inStock =
                    Number(
                      product.stock
                    ) > 0;

                  return (
                    <article
                      className="product-card"
                      key={product.id}
                    >
                      <div className="product-media">
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          onError={(
                            event
                          ) => {
                            event.currentTarget.src =
                              FALLBACK_IMAGE;
                          }}
                        />

                        <div className="product-badges">
                          {discount > 0 && (
                            <span className="sale-badge">
                              -{discount}%
                            </span>
                          )}

                          <span
                            className={`stock-badge ${
                              inStock
                                ? ""
                                : "is-empty"
                            }`}
                          >
                            {inStock
                              ? `${product.stock} in stock`
                              : "Out of stock"}
                          </span>
                        </div>
                      </div>

                      <div className="product-body">
                        <span className="product-category">
                          {product.category}
                        </span>

                        <h3>
                          {product.name}
                        </h3>

                        <p>
                          {
                            product.description
                          }
                        </p>

                        <div className="product-footer">
                          <div className="product-price">
                            <strong>
                              {formatPrice(
                                product.price
                              )}
                            </strong>

                            {oldPrice >
                              currentPrice && (
                              <del>
                                {formatPrice(
                                  product.oldPrice
                                )}
                              </del>
                            )}
                          </div>

                          <button
                            type="button"
                            disabled={
                              !inStock
                            }
                            onClick={() =>
                              onAddToCart(
                                product
                              )
                            }
                          >
                            {inStock
                              ? "Add +"
                              : "Sold out"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                }
              )}
            </div>
          ) : (
            <div className="empty-state">
              <strong>
                No matching products
              </strong>

              <p>
                Try another product name or
                category.
              </p>
            </div>
          )}
        </section>

        <section
          className="offer-banner"
          id="offers"
        >
          <div>
            <span className="eyebrow">
              WEEKEND OFFER
            </span>

            <h2>
              Save more on the goods you
              already love.
            </h2>

            <p>
              Products changed in the admin
              dashboard appear here
              immediately.
            </p>
          </div>

          <a
            className="button offer-button"
            href="#products"
          >
            Explore products
          </a>
        </section>
      </main>

      <footer
        className="site-footer"
        id="contact"
      >
        <div className="brand">
          <span className="brand-mark">
            S
          </span>

          <span className="brand-copy">
            <strong>Sale Kade</strong>

            <small>
              Simple. Fast. Local.
            </small>
          </span>
        </div>

        <p>
          © 2026 Sale Kade. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}