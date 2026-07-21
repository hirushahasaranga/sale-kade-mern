import { useMemo, useState } from "react";
import "./App.css";
import KineticGrid from "./components/KineticGrid";
import ProductCoverflow from "./components/ProductCoverflow";

const initialProducts = [
  {
    id: 1,
    name: "Plastic Storage Basket",
    category: "Plastic Items",
    price: 1250,
    stock: 18,
    image: "/products/plastic-basket.jpg",
  },
  {
    id: 2,
    name: "Electric Kettle",
    category: "Electrical Goods",
    price: 4500,
    stock: 12,
    image: "/products/electric-kettle.jpg",
  },
  {
    id: 3,
    name: "Children's Toy Car",
    category: "Toys",
    price: 1800,
    stock: 4,
    image: "/products/toy-car.jpg",
  },
  {
    id: 4,
    name: "Plastic Chair",
    category: "Plastic Items",
    price: 2200,
    stock: 25,
    image: "/products/plastic-chair.jpg",
  },
  {
    id: 5,
    name: "LED Table Lamp",
    category: "Electrical Goods",
    price: 2950,
    stock: 8,
    image: "/products/table-lamp.jpg",
  },
];

const orders = [
  {
    id: "SK-1001",
    customer: "Kasun Perera",
    total: 5750,
    status: "Pending",
  },
  {
    id: "SK-1002",
    customer: "Nimali Fernando",
    total: 3600,
    status: "Completed",
  },
  {
    id: "SK-1003",
    customer: "Sahan Silva",
    total: 2200,
    status: "Processing",
  },
];

const customers = [
  {
    id: 1,
    name: "Kasun Perera",
    phone: "077 123 4567",
    orders: 4,
  },
  {
    id: 2,
    name: "Nimali Fernando",
    phone: "071 987 6543",
    orders: 2,
  },
  {
    id: 3,
    name: "Sahan Silva",
    phone: "075 456 7890",
    orders: 1,
  },
];

const navigationItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "🏠",
  },
  {
    id: "products",
    label: "Products",
    icon: "📦",
  },
  {
    id: "categories",
    label: "Categories",
    icon: "🗂️",
  },
  {
    id: "orders",
    label: "Orders",
    icon: "🛒",
  },
  {
    id: "customers",
    label: "Customers",
    icon: "👥",
  },
];

const emptyProductForm = {
  name: "",
  category: "Plastic Items",
  price: "",
  stock: "",
  image: "/products/plastic-basket.jpg",
};

function App() {
  const [activePage, setActivePage] =
    useState("dashboard");

  const [products, setProducts] =
    useState(initialProducts);

  const [isProductModalOpen, setProductModalOpen] =
    useState(false);

  const [editingProductId, setEditingProductId] =
    useState(null);

  const [productForm, setProductForm] =
    useState(emptyProductForm);

  const [notificationsOpen, setNotificationsOpen] =
    useState(false);

  const [settings, setSettings] = useState({
    shopName: "Sale Kade",
    phone: "077 000 0000",
    whatsapp: "94770000000",
    address: "Colombo, Sri Lanka",
  });

  const formatPrice = (price) => {
    return `Rs. ${new Intl.NumberFormat(
      "en-LK"
    ).format(Number(price) || 0)}`;
  };

  const lowStockCount = products.filter(
    (product) => product.stock <= 5
  ).length;

  const categorySummary = useMemo(() => {
    const categories = [
      {
        name: "Plastic Items",
        icon: "🧺",
        className: "orange-category",
      },
      {
        name: "Electrical Goods",
        icon: "💡",
        className: "amber-category",
      },
      {
        name: "Toys",
        icon: "🧸",
        className: "red-category",
      },
    ];

    return categories.map((category) => ({
      ...category,
      count: products.filter(
        (product) =>
          product.category === category.name
      ).length,
    }));
  }, [products]);

  const statistics = [
    {
      id: 1,
      icon: "📦",
      title: "Total Products",
      value: products.length,
      description: "Products currently in the shop",
      className: "orange-stat",
    },
    {
      id: 2,
      icon: "🗂️",
      title: "Categories",
      value: categorySummary.length,
      description: "Active product categories",
      className: "amber-stat",
    },
    {
      id: 3,
      icon: "🛒",
      title: "New Orders",
      value: orders.length,
      description: "Customer orders received",
      className: "deep-orange-stat",
    },
    {
      id: 4,
      icon: "⚠️",
      title: "Low Stock",
      value: lowStockCount,
      description: "Products requiring attention",
      className: "red-stat",
    },
  ];

  const pageTitles = {
    dashboard: {
      label: "SALE KADE MANAGEMENT",
      title: "Dashboard Overview",
      description:
        "Manage your products, categories and customer orders.",
    },
    products: {
      label: "PRODUCT MANAGEMENT",
      title: "Products",
      description:
        "Add, edit and manage all Sale Kade products.",
    },
    categories: {
      label: "CATEGORY MANAGEMENT",
      title: "Categories",
      description:
        "View the number of products inside each category.",
    },
    orders: {
      label: "ORDER MANAGEMENT",
      title: "Customer Orders",
      description:
        "Review pending, processing and completed orders.",
    },
    customers: {
      label: "CUSTOMER MANAGEMENT",
      title: "Customers",
      description:
        "View customer information and order activity.",
    },
    settings: {
      label: "SHOP SETTINGS",
      title: "Settings",
      description:
        "Update the shop contact and business information.",
    },
    store: {
      label: "CUSTOMER WEBSITE",
      title: "Sale Kade Shop",
      description:
        "Preview how customers can browse your products.",
    },
  };

  const currentPage =
    pageTitles[activePage] || pageTitles.dashboard;

  const openAddProductModal = () => {
    setEditingProductId(null);
    setProductForm(emptyProductForm);
    setProductModalOpen(true);
  };

  const openEditProductModal = (product) => {
    setEditingProductId(product.id);

    setProductForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      image: product.image,
    });

    setProductModalOpen(true);
  };

  const closeProductModal = () => {
    setProductModalOpen(false);
    setEditingProductId(null);
    setProductForm(emptyProductForm);
  };

  const handleProductInputChange = (event) => {
    const { name, value } = event.target;

    setProductForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleImageSelection = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    const temporaryImageUrl =
      URL.createObjectURL(selectedFile);

    setProductForm((currentForm) => ({
      ...currentForm,
      image: temporaryImageUrl,
    }));
  };

  const saveProduct = (event) => {
    event.preventDefault();

    if (
      !productForm.name.trim() ||
      !productForm.price ||
      !productForm.stock
    ) {
      window.alert(
        "Please enter the product name, price and stock."
      );

      return;
    }

    const savedProduct = {
      id: editingProductId || Date.now(),
      name: productForm.name.trim(),
      category: productForm.category,
      price: Number(productForm.price),
      stock: Number(productForm.stock),
      image:
        productForm.image ||
        "/products/plastic-basket.jpg",
    };

    if (editingProductId) {
      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === editingProductId
            ? savedProduct
            : product
        )
      );
    } else {
      setProducts((currentProducts) => [
        savedProduct,
        ...currentProducts,
      ]);
    }

    closeProductModal();
    setActivePage("products");
  };

  const deleteProduct = (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    setProducts((currentProducts) =>
      currentProducts.filter(
        (product) => product.id !== productId
      )
    );
  };

  const openWhatsAppOrder = (product) => {
    const message = encodeURIComponent(
      `Hello Sale Kade, I would like to order ${product.name} for ${formatPrice(product.price)}.`
    );

    window.open(
      `https://wa.me/${settings.whatsapp}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const saveSettings = (event) => {
    event.preventDefault();

    window.alert(
      "Sale Kade settings were saved successfully."
    );
  };

  const renderStatistics = () => (
    <section className="statistics-grid">
      {statistics.map((item) => (
        <article
          className={`statistics-card ${item.className}`}
          key={item.id}
        >
          <div className="statistics-icon">
            {item.icon}
          </div>

          <p>{item.title}</p>
          <h3>{item.value}</h3>
          <span>{item.description}</span>
        </article>
      ))}
    </section>
  );

  const renderRecentProductsTable = () => (
    <section className="content-card products-table-card">
      <div className="section-title-row">
        <div>
          <p className="orange-label">
            LATEST INVENTORY
          </p>
          <h3>Recent Products</h3>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={() => setActivePage("products")}
        >
          View All Products
        </button>
      </div>

      <div className="table-scroll">
        <div className="product-table">
          <div className="product-table-header">
            <span>Product</span>
            <span>Category</span>
            <span>Price</span>
            <span>Stock</span>
            <span>Action</span>
          </div>

          {products.slice(0, 4).map((product) => (
            <div
              className="product-table-row"
              key={product.id}
            >
              <div className="table-product">
                <div className="product-small-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </div>

                <strong>{product.name}</strong>
              </div>

              <span>{product.category}</span>

              <strong>
                {formatPrice(product.price)}
              </strong>

              <span
                className={
                  product.stock <= 5
                    ? "stock-badge low-stock"
                    : "stock-badge in-stock"
                }
              >
                {product.stock <= 5
                  ? `${product.stock} left`
                  : `${product.stock} available`}
              </span>

              <button
                type="button"
                className="text-button"
                onClick={() =>
                  openEditProductModal(product)
                }
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const renderDashboard = () => (
    <>
      {renderStatistics()}

      <ProductCoverflow
        products={products}
        onManageProduct={openEditProductModal}
        onViewAll={() => setActivePage("products")}
      />

      <section className="dashboard-two-column">
        <article className="content-card">
          <div className="section-title-row">
            <div>
              <p className="orange-label">
                STORE MANAGEMENT
              </p>
              <h3>Quick Actions</h3>
            </div>
          </div>

          <div className="quick-action-list">
            <button
              type="button"
              className="quick-action-button"
              onClick={openAddProductModal}
            >
              <span className="quick-action-icon">
                ➕
              </span>

              <span>
                <strong>Add a new product</strong>
                <small>
                  Upload product details and photos
                </small>
              </span>

              <b>→</b>
            </button>

            <button
              type="button"
              className="quick-action-button"
              onClick={() =>
                setActivePage("categories")
              }
            >
              <span className="quick-action-icon">
                🗂️
              </span>

              <span>
                <strong>Manage categories</strong>
                <small>
                  View and organise shop categories
                </small>
              </span>

              <b>→</b>
            </button>

            <button
              type="button"
              className="quick-action-button"
              onClick={() => setActivePage("orders")}
            >
              <span className="quick-action-icon">
                🛒
              </span>

              <span>
                <strong>View customer orders</strong>
                <small>
                  Review pending and completed orders
                </small>
              </span>

              <b>→</b>
            </button>
          </div>
        </article>

        <article className="content-card">
          <div className="section-title-row">
            <div>
              <p className="orange-label">
                SHOP CATEGORIES
              </p>
              <h3>Category Overview</h3>
            </div>

            <button
              type="button"
              className="text-button"
              onClick={() =>
                setActivePage("categories")
              }
            >
              Manage
            </button>
          </div>

          <div className="category-summary-list">
            {categorySummary.map((category) => {
              const percentage = products.length
                ? Math.round(
                    (category.count /
                      products.length) *
                      100
                  )
                : 0;

              return (
                <div
                  className="category-summary-item"
                  key={category.name}
                >
                  <div className="category-summary-top">
                    <div>
                      <span
                        className={`category-icon-box ${category.className}`}
                      >
                        {category.icon}
                      </span>

                      <span>
                        <strong>{category.name}</strong>
                        <small>
                          {category.count} products
                        </small>
                      </span>
                    </div>

                    <b>{percentage}%</b>
                  </div>

                  <div className="progress-bar">
                    <div
                      style={{
                        width: `${percentage}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      {renderRecentProductsTable()}
    </>
  );

  const renderProducts = () => (
    <section className="content-card">
      <div className="section-title-row">
        <div>
          <p className="orange-label">
            PRODUCT INVENTORY
          </p>
          <h3>All Products</h3>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={openAddProductModal}
        >
          ＋ Add Product
        </button>
      </div>

      <div className="product-management-grid">
        {products.map((product) => (
          <article
            className="management-product-card"
            key={product.id}
          >
            <div className="management-image">
              <img
                src={product.image}
                alt={product.name}
              />

              <span
                className={
                  product.stock <= 5
                    ? "image-stock-badge low"
                    : "image-stock-badge"
                }
              >
                {product.stock <= 5
                  ? "Low Stock"
                  : "Available"}
              </span>
            </div>

            <div className="management-product-content">
              <span className="product-category-text">
                {product.category}
              </span>

              <h4>{product.name}</h4>

              <div className="product-price-stock">
                <strong>
                  {formatPrice(product.price)}
                </strong>

                <span>
                  Stock: {product.stock}
                </span>
              </div>

              <div className="product-card-actions">
                <button
                  type="button"
                  className="edit-product-button"
                  onClick={() =>
                    openEditProductModal(product)
                  }
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete-product-button"
                  onClick={() =>
                    deleteProduct(product.id)
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );

  const renderCategories = () => (
    <section className="category-page-grid">
      {categorySummary.map((category) => (
        <article
          className="category-page-card"
          key={category.name}
        >
          <div
            className={`large-category-icon ${category.className}`}
          >
            {category.icon}
          </div>

          <h3>{category.name}</h3>

          <p>
            {category.count} products are currently
            available in this category.
          </p>

          <button
            type="button"
            className="secondary-button"
            onClick={() => setActivePage("products")}
          >
            View Products
          </button>
        </article>
      ))}
    </section>
  );

  const renderOrders = () => (
    <section className="content-card">
      <div className="section-title-row">
        <div>
          <p className="orange-label">
            CUSTOMER ORDERS
          </p>
          <h3>Order List</h3>
        </div>
      </div>

      <div className="simple-table">
        <div className="simple-table-header order-grid">
          <span>Order ID</span>
          <span>Customer</span>
          <span>Total</span>
          <span>Status</span>
          <span>Action</span>
        </div>

        {orders.map((order) => (
          <div
            className="simple-table-row order-grid"
            key={order.id}
          >
            <strong>{order.id}</strong>
            <span>{order.customer}</span>
            <strong>{formatPrice(order.total)}</strong>

            <span
              className={`order-status ${order.status.toLowerCase()}`}
            >
              {order.status}
            </span>

            <button
              type="button"
              className="text-button"
              onClick={() =>
                window.alert(
                  `Opening order ${order.id}`
                )
              }
            >
              View
            </button>
          </div>
        ))}
      </div>
    </section>
  );

  const renderCustomers = () => (
    <section className="customer-grid">
      {customers.map((customer) => (
        <article
          className="customer-card"
          key={customer.id}
        >
          <div className="customer-avatar">
            {customer.name.charAt(0)}
          </div>

          <h3>{customer.name}</h3>
          <p>{customer.phone}</p>

          <span>
            {customer.orders} completed orders
          </span>

          <button
            type="button"
            className="secondary-button"
            onClick={() =>
              window.alert(
                `Customer: ${customer.name}`
              )
            }
          >
            View Customer
          </button>
        </article>
      ))}
    </section>
  );

  const renderSettings = () => (
    <section className="content-card settings-card">
      <div className="section-title-row">
        <div>
          <p className="orange-label">
            BUSINESS INFORMATION
          </p>
          <h3>Shop Settings</h3>
        </div>
      </div>

      <form
        className="settings-form"
        onSubmit={saveSettings}
      >
        <label>
          Shop name

          <input
            type="text"
            value={settings.shopName}
            onChange={(event) =>
              setSettings((currentSettings) => ({
                ...currentSettings,
                shopName: event.target.value,
              }))
            }
          />
        </label>

        <label>
          Telephone number

          <input
            type="text"
            value={settings.phone}
            onChange={(event) =>
              setSettings((currentSettings) => ({
                ...currentSettings,
                phone: event.target.value,
              }))
            }
          />
        </label>

        <label>
          WhatsApp number

          <input
            type="text"
            value={settings.whatsapp}
            onChange={(event) =>
              setSettings((currentSettings) => ({
                ...currentSettings,
                whatsapp: event.target.value,
              }))
            }
          />
        </label>

        <label>
          Shop address

          <textarea
            rows="4"
            value={settings.address}
            onChange={(event) =>
              setSettings((currentSettings) => ({
                ...currentSettings,
                address: event.target.value,
              }))
            }
          />
        </label>

        <button
          type="submit"
          className="primary-button settings-save-button"
        >
          Save Settings
        </button>
      </form>
    </section>
  );

  const renderStore = () => (
    <section className="store-preview">
      <div className="store-hero">
        <div>
          <p>WELCOME TO SALE KADE</p>
          <h3>
            Quality products at affordable prices
          </h3>

          <span>
            Plastic goods, electrical products and
            children's toys.
          </span>
        </div>

        <button
          type="button"
          className="white-button"
          onClick={() => setActivePage("dashboard")}
        >
          Return to Dashboard
        </button>
      </div>

      <div className="store-product-grid">
        {products.map((product) => (
          <article
            className="store-product-card"
            key={product.id}
          >
            <img
              src={product.image}
              alt={product.name}
            />

            <div>
              <span>{product.category}</span>
              <h4>{product.name}</h4>
              <strong>
                {formatPrice(product.price)}
              </strong>

              <button
                type="button"
                className="primary-button order-button"
                onClick={() =>
                  openWhatsAppOrder(product)
                }
              >
                Order on WhatsApp
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );

  const renderCurrentPage = () => {
    switch (activePage) {
      case "products":
        return renderProducts();

      case "categories":
        return renderCategories();

      case "orders":
        return renderOrders();

      case "customers":
        return renderCustomers();

      case "settings":
        return renderSettings();

      case "store":
        return renderStore();

      default:
        return renderDashboard();
    }
  };

  return (
    <main className="dashboard-page">
      <div className="animation-background">
        <KineticGrid
          background="#fffaf5"
          dotColor="#f97316"
          lineColor="#fdba74"
          trailColor="#ea580c"
          spacing={34}
          radius={280}
          strength={4}
          trail
        />
      </div>

      <div className="dashboard-layout">
        <aside className="sidebar">
          <button
            type="button"
            className="brand"
            onClick={() => setActivePage("dashboard")}
          >
            <div className="brand-icon">S</div>

            <div>
              <h1>Sale Kade</h1>
              <p>Shop Management</p>
            </div>
          </button>

          <p className="sidebar-label">MAIN MENU</p>

          <nav className="sidebar-navigation">
            {navigationItems.map((item) => (
              <button
                type="button"
                className={
                  activePage === item.id
                    ? "navigation-item active"
                    : "navigation-item"
                }
                key={item.id}
                onClick={() =>
                  setActivePage(item.id)
                }
              >
                <span className="navigation-icon">
                  {item.icon}
                </span>

                <span>{item.label}</span>

                {item.id === "products" && (
                  <span className="navigation-count">
                    {products.length}
                  </span>
                )}

                {item.id === "orders" && (
                  <span className="navigation-count">
                    {orders.length}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <p className="sidebar-label settings-label">
            SYSTEM
          </p>

          <nav className="sidebar-navigation">
            <button
              type="button"
              className={
                activePage === "settings"
                  ? "navigation-item active"
                  : "navigation-item"
              }
              onClick={() =>
                setActivePage("settings")
              }
            >
              <span className="navigation-icon">
                ⚙️
              </span>

              <span>Settings</span>
            </button>

            <button
              type="button"
              className={
                activePage === "store"
                  ? "navigation-item active"
                  : "navigation-item"
              }
              onClick={() => setActivePage("store")}
            >
              <span className="navigation-icon">
                🌐
              </span>

              <span>View Website</span>
            </button>
          </nav>

          <div className="sidebar-footer">
            <div className="admin-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <p>admin@salekade.lk</p>
            </div>

            <button
              type="button"
              className="logout-button"
              title="Log out"
              onClick={() =>
                window.alert(
                  "Logout will be connected after authentication is added."
                )
              }
            >
              ↗
            </button>
          </div>
        </aside>

        <section className="dashboard-content">
          <header className="dashboard-header">
            <div>
              <p className="small-label">
                {currentPage.label}
              </p>

              <h2>{currentPage.title}</h2>

              <p className="welcome-text">
                {currentPage.description}
              </p>
            </div>

            <div className="header-actions">
              <div className="notification-wrapper">
                <button
                  type="button"
                  className="notification-button"
                  aria-label="Notifications"
                  onClick={() =>
                    setNotificationsOpen(
                      (currentValue) =>
                        !currentValue
                    )
                  }
                >
                  🔔
                  <span />
                </button>

                {notificationsOpen && (
                  <div className="notification-panel">
                    <div>
                      <strong>Notifications</strong>

                      <button
                        type="button"
                        onClick={() =>
                          setNotificationsOpen(false)
                        }
                      >
                        ×
                      </button>
                    </div>

                    <p>
                      ⚠️ {lowStockCount} products have
                      low stock.
                    </p>

                    <p>
                      🛒 {orders.length} customer orders
                      are available.
                    </p>

                    <button
                      type="button"
                      className="notification-action"
                      onClick={() => {
                        setActivePage("products");
                        setNotificationsOpen(false);
                      }}
                    >
                      Check Products
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="primary-button add-product-button"
                onClick={openAddProductModal}
              >
                ＋ Add Product
              </button>
            </div>
          </header>

          {renderCurrentPage()}
        </section>
      </div>

      {isProductModalOpen && (
        <div
          className="modal-overlay"
          onMouseDown={closeProductModal}
        >
          <div
            className="product-modal"
            onMouseDown={(event) =>
              event.stopPropagation()
            }
          >
            <div className="modal-header">
              <div>
                <p className="orange-label">
                  PRODUCT INFORMATION
                </p>

                <h3>
                  {editingProductId
                    ? "Edit Product"
                    : "Add New Product"}
                </h3>
              </div>

              <button
                type="button"
                className="modal-close-button"
                onClick={closeProductModal}
              >
                ×
              </button>
            </div>

            <form
              className="product-form"
              onSubmit={saveProduct}
            >
              <div className="image-preview">
                <img
                  src={productForm.image}
                  alt="Product preview"
                />
              </div>

              <label className="file-upload-button">
                Select Product Photo

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelection}
                />
              </label>

              <label>
                Product name

                <input
                  type="text"
                  name="name"
                  value={productForm.name}
                  onChange={handleProductInputChange}
                  placeholder="Example: Plastic Chair"
                />
              </label>

              <label>
                Category

                <select
                  name="category"
                  value={productForm.category}
                  onChange={handleProductInputChange}
                >
                  <option value="Plastic Items">
                    Plastic Items
                  </option>

                  <option value="Electrical Goods">
                    Electrical Goods
                  </option>

                  <option value="Toys">
                    Toys
                  </option>
                </select>
              </label>

              <div className="form-two-columns">
                <label>
                  Price

                  <input
                    type="number"
                    name="price"
                    min="0"
                    value={productForm.price}
                    onChange={handleProductInputChange}
                    placeholder="1250"
                  />
                </label>

                <label>
                  Stock quantity

                  <input
                    type="number"
                    name="stock"
                    min="0"
                    value={productForm.stock}
                    onChange={handleProductInputChange}
                    placeholder="10"
                  />
                </label>
              </div>

              <label>
                Existing image path

                <input
                  type="text"
                  name="image"
                  value={productForm.image}
                  onChange={handleProductInputChange}
                  placeholder="/products/product.jpg"
                />
              </label>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={closeProductModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  {editingProductId
                    ? "Save Changes"
                    : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;