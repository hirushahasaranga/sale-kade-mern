import { useState } from "react";
import "./AuthPage.css";

const CUSTOMER_STORAGE_KEY = "saleKadeCustomers";

const ADMIN_ACCOUNT = {
  id: "admin-001",
  name: "Sale Kade Admin",
  email: "admin@gmail.com",
  password: "Admin1234",
  role: "admin",
};

const EMPTY_FORM = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function loadCustomers() {
  try {
    const savedCustomers = localStorage.getItem(
      CUSTOMER_STORAGE_KEY
    );

    if (!savedCustomers) {
      return [];
    }

    const parsedCustomers = JSON.parse(savedCustomers);

    return Array.isArray(parsedCustomers)
      ? parsedCustomers
      : [];
  } catch (error) {
    console.error("Unable to load customers:", error);
    return [];
  }
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M4 6.5h16v11H4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      <path
        d="m4.7 7.2 7.3 5.7 7.3-5.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect
        x="5"
        y="10"
        width="14"
        height="10"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <path
        d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="8"
        r="3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <path
        d="M5 20c.7-4 3.1-6 7-6s6.3 2 7 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AuthPage({
  onAuthenticated,
}) {
  const [accountType, setAccountType] =
    useState("customer");

  const [formMode, setFormMode] =
    useState("login");

  const [form, setForm] =
    useState(EMPTY_FORM);

  const [message, setMessage] =
    useState("");

  const [messageType, setMessageType] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  function updateField(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setMessage("");
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setMessage("");
    setMessageType("");
    setShowPassword(false);
  }

  function selectAccountType(type) {
    setAccountType(type);
    setFormMode("login");
    resetForm();
  }

  function selectFormMode(mode) {
    setFormMode(mode);
    resetForm();
  }

  function showError(text) {
    setMessage(text);
    setMessageType("error");
  }

  function showSuccess(text) {
    setMessage(text);
    setMessageType("success");
  }

  function loginAdmin() {
    const email = form.email
      .trim()
      .toLowerCase();

    if (
      email !==
        ADMIN_ACCOUNT.email.toLowerCase() ||
      form.password !==
        ADMIN_ACCOUNT.password
    ) {
      showError(
        "The admin email or password is incorrect."
      );

      return;
    }

    const safeAdmin = {
      id: ADMIN_ACCOUNT.id,
      name: ADMIN_ACCOUNT.name,
      email: ADMIN_ACCOUNT.email,
      role: ADMIN_ACCOUNT.role,
    };

    onAuthenticated(safeAdmin);
  }

  function loginCustomer() {
    const customers = loadCustomers();

    const email = form.email
      .trim()
      .toLowerCase();

    const customer = customers.find(
      (item) =>
        String(item.email)
          .toLowerCase() === email &&
        item.password === form.password
    );

    if (!customer) {
      showError(
        "Customer account not found. Check your details or register first."
      );

      return;
    }

    const safeCustomer = {
      id: customer.id,
      name: customer.name,
      email: customer.email,
      role: "customer",
    };

    onAuthenticated(safeCustomer);
  }

  function registerCustomer() {
    const name = form.name.trim();

    const email = form.email
      .trim()
      .toLowerCase();

    const password = form.password;

    if (
      !name ||
      !email ||
      !password ||
      !form.confirmPassword
    ) {
      showError(
        "Complete all required fields."
      );

      return;
    }

    if (password.length < 6) {
      showError(
        "Your password must contain at least 6 characters."
      );

      return;
    }

    if (
      password !== form.confirmPassword
    ) {
      showError(
        "The passwords do not match."
      );

      return;
    }

    const customers = loadCustomers();

    const accountExists = customers.some(
      (customer) =>
        String(customer.email)
          .toLowerCase() === email
    );

    if (accountExists) {
      showError(
        "A customer account already exists with this email."
      );

      return;
    }

    const newCustomer = {
      id: `customer-${Date.now()}`,
      name,
      email,
      password,
      role: "customer",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      CUSTOMER_STORAGE_KEY,
      JSON.stringify([
        ...customers,
        newCustomer,
      ])
    );

    setFormMode("login");

    setForm({
      name: "",
      email,
      password: "",
      confirmPassword: "",
    });

    showSuccess(
      "Account created successfully. Enter your password to log in."
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (accountType === "admin") {
      if (
        !form.email.trim() ||
        !form.password
      ) {
        showError(
          "Enter the admin email and password."
        );

        return;
      }

      loginAdmin();
      return;
    }

    if (formMode === "register") {
      registerCustomer();
      return;
    }

    if (
      !form.email.trim() ||
      !form.password
    ) {
      showError(
        "Enter your email and password."
      );

      return;
    }

    loginCustomer();
  }

  const pageTitle =
    accountType === "admin"
      ? "Shop owner login"
      : formMode === "register"
        ? "Create your account"
        : "Welcome back";

  const pageDescription =
    accountType === "admin"
      ? "Access the Sale Kade product and inventory management dashboard."
      : formMode === "register"
        ? "Create a customer account and start shopping with Sale Kade."
        : "Log in to browse products, offers and fresh arrivals.";

  return (
    <main className="sk-auth-page">
      <div className="sk-auth-orb sk-auth-orb-one" />
      <div className="sk-auth-orb sk-auth-orb-two" />

      <section className="sk-auth-layout">
        <aside className="sk-auth-showcase">
          <div className="sk-auth-brand">
            <span className="sk-auth-logo">
              S
            </span>

            <span>
              <strong>Sale Kade</strong>
              <small>
                Everything you need
              </small>
            </span>
          </div>

          <div className="sk-auth-showcase-copy">
            <span className="sk-auth-eyebrow">
              SMART LOCAL SHOPPING
            </span>

            <h1>
              Shop simply.
              <br />
              Manage easily.
            </h1>

            <p>
              One smooth portal for customers
              and shop owners.
            </p>
          </div>

          <div className="sk-auth-features">
            <article>
              <span>01</span>

              <div>
                <strong>
                  Discover products
                </strong>

                <p>
                  Browse fresh goods and
                  special offers.
                </p>
              </div>
            </article>

            <article>
              <span>02</span>

              <div>
                <strong>
                  Customer accounts
                </strong>

                <p>
                  Register and access your
                  personal shopping portal.
                </p>
              </div>
            </article>

            <article>
              <span>03</span>

              <div>
                <strong>
                  Admin controls
                </strong>

                <p>
                  Add, edit and manage shop
                  products.
                </p>
              </div>
            </article>
          </div>

          <div className="sk-auth-mini-stats">
            <div>
              <strong>24/7</strong>
              <span>Shopping</span>
            </div>

            <div>
              <strong>Fast</strong>
              <span>Access</span>
            </div>

            <div>
              <strong>Secure</strong>
              <span>Portal</span>
            </div>
          </div>
        </aside>

        <section className="sk-auth-card">
          <div className="sk-auth-mobile-brand">
            <span className="sk-auth-logo">
              S
            </span>

            <span>
              <strong>Sale Kade</strong>
              <small>
                Everything you need
              </small>
            </span>
          </div>

          <div className="sk-account-switch">
            <button
              type="button"
              className={
                accountType === "customer"
                  ? "is-active"
                  : ""
              }
              onClick={() =>
                selectAccountType("customer")
              }
            >
              Customer
            </button>

            <button
              type="button"
              className={
                accountType === "admin"
                  ? "is-active"
                  : ""
              }
              onClick={() =>
                selectAccountType("admin")
              }
            >
              Shop Owner
            </button>
          </div>

          <div className="sk-auth-heading">
            <span className="sk-auth-eyebrow">
              SALE KADE PORTAL
            </span>

            <h2>{pageTitle}</h2>

            <p>{pageDescription}</p>
          </div>

          {accountType === "customer" && (
            <div className="sk-mode-switch">
              <button
                type="button"
                className={
                  formMode === "login"
                    ? "is-active"
                    : ""
                }
                onClick={() =>
                  selectFormMode("login")
                }
              >
                Login
              </button>

              <button
                type="button"
                className={
                  formMode === "register"
                    ? "is-active"
                    : ""
                }
                onClick={() =>
                  selectFormMode("register")
                }
              >
                Register
              </button>
            </div>
          )}

          <form
            className="sk-auth-form"
            onSubmit={handleSubmit}
          >
            {accountType === "customer" &&
              formMode === "register" && (
                <label>
                  <span>Full name</span>

                  <div className="sk-auth-input">
                    <UserIcon />

                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={updateField}
                      placeholder="Enter your full name"
                      autoComplete="name"
                    />
                  </div>
                </label>
              )}

            <label>
              <span>Email address</span>

              <div className="sk-auth-input">
                <MailIcon />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="Enter your email"
                  autoComplete="email"
                />
              </div>
            </label>

            <label>
              <span>Password</span>

              <div className="sk-auth-input">
                <LockIcon />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  value={form.password}
                  onChange={updateField}
                  placeholder="Enter your password"
                  autoComplete={
                    formMode === "register"
                      ? "new-password"
                      : "current-password"
                  }
                />

                <button
                  className="sk-password-toggle"
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (current) => !current
                    )
                  }
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </button>
              </div>
            </label>

            {accountType === "customer" &&
              formMode === "register" && (
                <label>
                  <span>
                    Confirm password
                  </span>

                  <div className="sk-auth-input">
                    <LockIcon />

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      name="confirmPassword"
                      value={
                        form.confirmPassword
                      }
                      onChange={updateField}
                      placeholder="Enter password again"
                      autoComplete="new-password"
                    />
                  </div>
                </label>
              )}

            {message && (
              <div
                className={`sk-auth-message ${messageType}`}
              >
                {message}
              </div>
            )}

            <button
              className="sk-auth-submit"
              type="submit"
            >
              {accountType === "admin"
                ? "Open Admin Dashboard"
                : formMode === "register"
                  ? "Create Account"
                  : "Enter Customer Portal"}

              <span>→</span>
            </button>
          </form>

          {accountType === "admin" && (
            <div className="sk-admin-demo">
              <div>
                <strong>
                  Demo shop-owner account
                </strong>

                <span>
                  Use these details to open
                  the admin dashboard.
                </span>
              </div>

              <p>
                <span>Email</span>
                <b>admin@gmail.com</b>
              </p>

              <p>
                <span>Password</span>
                <b>Admin1234</b>
              </p>
            </div>
          )}

          <p className="sk-auth-footer">
            Demo project only. Account data stays
            in this browser; do not reuse a real
            password.
          </p>
        </section>
      </section>
    </main>
  );
}
