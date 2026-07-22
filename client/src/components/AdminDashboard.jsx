import { useState } from "react";

import {
  DEFAULT_PRODUCTS,
  EMPTY_PRODUCT_FORM,
  formatPrice,
} from "../data/products";

const FALLBACK_IMAGE =
  "https://placehold.co/400x400/fff1e7/ff6a00?text=Product";

export default function AdminDashboard({
  products,
  setProducts,
  onClose,
}) {
  const [form, setForm] = useState(
    EMPTY_PRODUCT_FORM
  );

  const [editingId, setEditingId] =
    useState(null);

  const [message, setMessage] =
    useState("");

  const totalStock = products.reduce(
    (total, product) =>
      total +
      Number(product.stock || 0),
    0
  );

  const featuredCount = products.filter(
    (product) => product.featured
  ).length;

  const lowStockCount = products.filter(
    (product) => {
      const stock = Number(
        product.stock || 0
      );

      return stock > 0 && stock <= 5;
    }
  ).length;

  function handleChange(event) {
    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    setForm((current) => ({
      ...current,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  }

  function handleImageFile(event) {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    if (
      !file.type.startsWith("image/")
    ) {
      setMessage(
        "Please select a valid image file."
      );

      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((current) => ({
        ...current,

        image: String(
          reader.result || ""
        ),
      }));

      setMessage(
        "Image selected. Save the product to apply it."
      );
    };

    reader.onerror = () => {
      setMessage(
        "The selected image could not be read."
      );
    };

    reader.readAsDataURL(file);
  }

  function resetForm() {
    setForm(EMPTY_PRODUCT_FORM);
    setEditingId(null);
  }

  function saveProduct(event) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.category.trim() ||
      form.price === "" ||
      form.stock === "" ||
      !form.image.trim()
    ) {
      setMessage(
        "Complete all required fields before saving."
      );

      return;
    }

    const product = {
      id:
        editingId ||
        `product-${Date.now()}`,

      name: form.name.trim(),

      category:
        form.category.trim(),

      price: Number(form.price),

      oldPrice: Number(
        form.oldPrice || form.price
      ),

      stock: Number(form.stock),

      description:
        form.description.trim() ||
        "Quality product available from Sale Kade.",

      image: form.image.trim(),

      featured: Boolean(
        form.featured
      ),
    };

    if (editingId) {
      setProducts((current) =>
        current.map((item) =>
          item.id === editingId
            ? product
            : item
        )
      );

      setMessage(
        `${product.name} was updated successfully.`
      );
    } else {
      setProducts((current) => [
        product,
        ...current,
      ]);

      setMessage(
        `${product.name} was added successfully.`
      );
    }

    resetForm();
  }

  function editProduct(product) {
    setEditingId(product.id);

    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice,
      stock: product.stock,
      description:
        product.description,
      image: product.image,
      featured: Boolean(
        product.featured
      ),
    });

    setMessage(
      `Editing ${product.name}.`
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function deleteProduct(product) {
    const confirmed =
      window.confirm(
        `Delete "${product.name}"?`
      );

    if (!confirmed) {
      return;
    }

    setProducts((current) =>
      current.filter(
        (item) =>
          item.id !== product.id
      )
    );

    if (editingId === product.id) {
      resetForm();
    }

    setMessage(
      `${product.name} was deleted.`
    );
  }

  function restoreProducts() {
    const confirmed =
      window.confirm(
        "Restore the original demo products? Current product changes will be replaced."
      );

    if (!confirmed) {
      return;
    }

    setProducts(DEFAULT_PRODUCTS);

    resetForm();

    setMessage(
      "Original products restored."
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="brand admin-brand">
          <span className="brand-mark">
            S
          </span>

          <span className="brand-copy">
            <strong>Sale Kade</strong>

            <small>
              Admin control
            </small>
          </span>
        </div>

        <nav className="admin-nav">
          <button
            type="button"
            className="is-selected"
          >
            <span>▦</span>
            Product management
          </button>

          <button
            type="button"
            onClick={onClose}
          >
            <span>⌂</span>
            Customer dashboard
          </button>
        </nav>

        <div className="admin-help">
          <strong>
            Live product editing
          </strong>

          <p>
            Add, edit, feature or remove
            goods. Changes appear on the
            customer dashboard
            automatically.
          </p>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <span className="eyebrow">
              ADMIN DASHBOARD
            </span>

            <h1>Manage your goods</h1>

            <p>
              Add, edit, feature, restock or
              remove shop products.
            </p>
          </div>

          <button
            className="button button-ghost"
            type="button"
            onClick={onClose}
          >
            View customer shop
          </button>
        </header>

        <section className="admin-stats">
          <article>
            <span>Total products</span>
            <strong>
              {products.length}
            </strong>
          </article>

          <article>
            <span>Total stock</span>
            <strong>{totalStock}</strong>
          </article>

          <article>
            <span>Featured goods</span>
            <strong>
              {featuredCount}
            </strong>
          </article>

          <article>
            <span>Low stock</span>
            <strong>
              {lowStockCount}
            </strong>
          </article>
        </section>

        <section className="admin-workspace">
          <form
            className="admin-card product-form"
            onSubmit={saveProduct}
          >
            <div className="admin-card-heading">
              <div>
                <span className="eyebrow">
                  {editingId
                    ? "EDIT PRODUCT"
                    : "ADD PRODUCT"}
                </span>

                <h2>
                  {editingId
                    ? "Update product details"
                    : "Create a new product"}
                </h2>
              </div>

              {editingId && (
                <button
                  className="text-button"
                  type="button"
                  onClick={resetForm}
                >
                  Cancel edit
                </button>
              )}
            </div>

            {message && (
              <div className="admin-message">
                {message}
              </div>
            )}

            <div className="form-grid">
              <label>
                Product name *

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Fresh Mango Pack"
                />
              </label>

              <label>
                Category *

                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Groceries"
                />
              </label>

              <label>
                Selling price (Rs.) *

                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="2500"
                />
              </label>

              <label>
                Old price (Rs.)

                <input
                  type="number"
                  name="oldPrice"
                  min="0"
                  step="0.01"
                  value={form.oldPrice}
                  onChange={handleChange}
                  placeholder="3000"
                />
              </label>

              <label>
                Stock quantity *

                <input
                  type="number"
                  name="stock"
                  min="0"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="10"
                />
              </label>

              <label className="featured-toggle">
                <input
                  type="checkbox"
                  name="featured"
                  checked={
                    form.featured
                  }
                  onChange={handleChange}
                />

                <span>
                  <strong>
                    Featured product
                  </strong>

                  <small>
                    Show in the magnetic
                    carousel
                  </small>
                </span>
              </label>

              <label className="form-wide">
                Description

                <textarea
                  name="description"
                  rows="4"
                  value={
                    form.description
                  }
                  onChange={handleChange}
                  placeholder="Write a short product description."
                />
              </label>

              <label className="form-wide">
                Product image URL *

                <input
                  type="text"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://example.com/product-image.jpg"
                />
              </label>

              <label className="form-wide file-field">
                Or choose an image from this
                computer

                <input
                  type="file"
                  accept="image/*"
                  onChange={
                    handleImageFile
                  }
                />

                <small>
                  For this browser demo,
                  smaller images work best
                  with local storage.
                </small>
              </label>
            </div>

            {form.image && (
              <div className="image-preview">
                <img
                  src={form.image}
                  alt="Selected product preview"
                  onError={(event) => {
                    event.currentTarget.src =
                      FALLBACK_IMAGE;
                  }}
                />

                <span>
                  Product image preview
                </span>
              </div>
            )}

            <div className="form-actions">
              <button
                className="button button-primary"
                type="submit"
              >
                {editingId
                  ? "Save changes"
                  : "Add product"}
              </button>

              <button
                className="button button-ghost"
                type="button"
                onClick={resetForm}
              >
                Clear form
              </button>
            </div>
          </form>

          <section className="admin-card inventory-card">
            <div className="admin-card-heading">
              <div>
                <span className="eyebrow">
                  INVENTORY
                </span>

                <h2>
                  Current products
                </h2>
              </div>

              <button
                className="text-button is-danger"
                type="button"
                onClick={
                  restoreProducts
                }
              >
                Restore demo
              </button>
            </div>

            {products.length ? (
              <div className="inventory-list">
                {products.map(
                  (product) => (
                    <article
                      className="inventory-row"
                      key={product.id}
                    >
                      <img
                        src={
                          product.image
                        }
                        alt={
                          product.name
                        }
                        onError={(
                          event
                        ) => {
                          event.currentTarget.src =
                            FALLBACK_IMAGE;
                        }}
                      />

                      <div className="inventory-copy">
                        <div>
                          <span>
                            {
                              product.category
                            }
                          </span>

                          {product.featured && (
                            <b>
                              Featured
                            </b>
                          )}
                        </div>

                        <h3>
                          {
                            product.name
                          }
                        </h3>

                        <p>
                          {formatPrice(
                            product.price
                          )}{" "}
                          ·{" "}
                          {
                            product.stock
                          }{" "}
                          in stock
                        </p>
                      </div>

                      <div className="inventory-actions">
                        <button
                          type="button"
                          onClick={() =>
                            editProduct(
                              product
                            )
                          }
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() =>
                            deleteProduct(
                              product
                            )
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  )
                )}
              </div>
            ) : (
              <div className="empty-state">
                <strong>
                  No products available
                </strong>

                <p>
                  Add your first product
                  using the form.
                </p>
              </div>
            )}
          </section>
        </section>
      </main>
    </div>
  );
}