import { useState } from "react";
import "./App.css";

const ADMIN_ACCOUNT = {
  name: "Hirusha",
  email: "admin@gmail.com",
  password: "Admin1234",
  role: "admin",
};

const CUSTOMER_STORAGE_KEY = "saleKadeCustomers";
const SESSION_STORAGE_KEY = "saleKadeCurrentUser";

const featuredProducts = [
  {
    id: 1,
    icon: "🎧",
    name: "Wireless Headphones",
    category: "Electronics",
    price: "Rs. 8,500",
  },
  {
    id: 2,
    icon: "⌚",
    name: "Smart Watch",
    category: "Accessories",
    price: "Rs. 12,900",
  },
  {
    id: 3,
    icon: "🎒",
    name: "Premium Backpack",
    category: "Fashion",
    price: "Rs. 6,250",
  },
];

const adminStatistics = [
  {
    icon: "📦",
    title: "Total Products",
    value: "128",
    description: "Products currently available",
  },
  {
    icon: "🛒",
    title: "New Orders",
    value: "24",
    description: "Orders waiting to process",
  },
  {
    icon: "👥",
    title: "Customers",
    value: "356",
    description: "Registered customers",
  },
  {
    icon: "💰",
    title: "Monthly Sales",
    value: "Rs. 245K",
    description: "Sales recorded this month",
  },
];

function getCustomers() {
  try {
    const customers = localStorage.getItem(CUSTOMER_STORAGE_KEY);

    if (!customers) {
      return [];
    }

    const parsedCustomers = JSON.parse(customers);

    return Array.isArray(parsedCustomers) ? parsedCustomers : [];
  } catch (error) {
    console.error("Could not read customer accounts:", error);
    return [];
  }
}

function saveCustomers(customers) {
  localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customers));
}

function saveUserSession(user, rememberMe) {
  const sessionValue = JSON.stringify(user);

  if (rememberMe) {
    localStorage.setItem(SESSION_STORAGE_KEY, sessionValue);
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } else {
    sessionStorage.setItem(SESSION_STORAGE_KEY, sessionValue);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
}

function getSavedUser() {
  const savedUser =
    localStorage.getItem(SESSION_STORAGE_KEY) ||
    sessionStorage.getItem(SESSION_STORAGE_KEY);

  if (!savedUser) {
    return null;
  }

  try {
    return JSON.parse(savedUser);
  } catch (error) {
    console.error("Could not read login session:", error);
    return null;
  }
}

function clearUserSession() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
}

function Logo() {
  return (
    <div className="logo">
      <div className="logo-symbol">
        <span className="logo-handle" />
        <span>S</span>
      </div>

      <div className="logo-copy">
        <strong>SALE KADE</strong>
        <small>Smart shopping made simple</small>
      </div>
    </div>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      <path
        d="m3 7 9 6 9-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="4"
        y="10"
        width="16"
        height="11"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <path
        d="M8 10V7a4 4 0 0 1 8 0v3"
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
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="8"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <path
        d="M4 21a8 8 0 0 1 16 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10.2 21 3 13.8 3 5a2 2 0 0 1 2-2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EyeIcon({ visible }) {
  if (visible) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M3 12c0-2.5 4-7 9-7s9 4.5 9 7-4 7-9 7-9-4.5-9-7Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        <circle
          cx="12"
          cy="12"
          r="2.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 3l18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      <path
        d="M10.7 10.7a2 2 0 0 0 2.6 2.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      <path
        d="M6.5 6.4C4.3 7.9 3 10.4 3 12c0 2.5 4 7 9 7 1.3 0 2.6-.3 3.7-.8M10 5.2c.6-.1 1.3-.2 2-.2 5 0 9 4.5 9 7 0 1-.7 2.3-1.8 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InputField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  error,
  icon,
  onChange,
  autoComplete,
  rightButton,
}) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>

      <div className={`input-container ${error ? "has-error" : ""}`}>
        <span className="input-leading-icon">{icon}</span>

        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
        />

        {rightButton}
      </div>

      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

function AuthPage({ onAuthenticated }) {
  const [accountType, setAccountType] = useState("customer");
  const [customerMode, setCustomerMode] = useState("login");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [rememberMe, setRememberMe] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const isRegister =
    accountType === "customer" && customerMode === "register";

  const updateField = (fieldName, value) => {
    setForm((currentForm) => ({
      ...currentForm,
      [fieldName]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [fieldName]: "",
      general: "",
    }));

    setSuccessMessage("");
  };

  const resetAuthenticationForm = () => {
    setForm({
      name: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setErrors({});
    setSuccessMessage("");
    setAcceptTerms(false);
    setRememberMe(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const changeAccountType = (newType) => {
    setAccountType(newType);
    setCustomerMode("login");
    resetAuthenticationForm();
  };

  const changeCustomerMode = (newMode) => {
    setCustomerMode(newMode);
    resetAuthenticationForm();
  };

  const validateForm = () => {
    const newErrors = {};
    const email = form.email.trim().toLowerCase();

    if (isRegister && !form.name.trim()) {
      newErrors.name = "Please enter your full name.";
    }

    if (isRegister && !form.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (
      isRegister &&
      form.phone.replace(/\D/g, "").length < 9
    ) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!email) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.password) {
      newErrors.password = "Please enter your password.";
    } else if (isRegister && form.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters.";
    }

    if (isRegister && !form.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (
      isRegister &&
      form.password !== form.confirmPassword
    ) {
      newErrors.confirmPassword = "The two passwords do not match.";
    }

    if (isRegister && !acceptTerms) {
      newErrors.terms = "You must accept the terms and conditions.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSuccessMessage("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    window.setTimeout(() => {
      const cleanEmail = form.email.trim().toLowerCase();

      if (accountType === "admin") {
        const correctEmail = cleanEmail === ADMIN_ACCOUNT.email;
        const correctPassword =
          form.password === ADMIN_ACCOUNT.password;

        if (!correctEmail || !correctPassword) {
          setErrors({
            general:
              "Incorrect shop-owner email or password. Please try again.",
          });

          setLoading(false);
          return;
        }

        const adminUser = {
          name: ADMIN_ACCOUNT.name,
          email: ADMIN_ACCOUNT.email,
          role: "admin",
        };

        saveUserSession(adminUser, rememberMe);
        setLoading(false);
        onAuthenticated(adminUser);
        return;
      }

      const customers = getCustomers();

      if (customerMode === "register") {
        const existingCustomer = customers.find(
          (customer) => customer.email === cleanEmail
        );

        if (existingCustomer) {
          setErrors({
            email:
              "A customer account already exists with this email address.",
          });

          setLoading(false);
          return;
        }

        const newCustomer = {
          id: Date.now(),
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: cleanEmail,
          password: form.password,
          role: "customer",
          createdAt: new Date().toISOString(),
        };

        saveCustomers([...customers, newCustomer]);

        const customerSession = {
          id: newCustomer.id,
          name: newCustomer.name,
          phone: newCustomer.phone,
          email: newCustomer.email,
          role: "customer",
        };

        saveUserSession(customerSession, rememberMe);
        setLoading(false);
        onAuthenticated(customerSession);
        return;
      }

      const customer = customers.find(
        (savedCustomer) =>
          savedCustomer.email === cleanEmail &&
          savedCustomer.password === form.password
      );

      if (!customer) {
        setErrors({
          general:
            "Customer account not found or the password is incorrect.",
        });

        setLoading(false);
        return;
      }

      const customerSession = {
        id: customer.id,
        name: customer.name,
        phone: customer.phone,
        email: customer.email,
        role: "customer",
      };

      saveUserSession(customerSession, rememberMe);
      setLoading(false);
      onAuthenticated(customerSession);
    }, 700);
  };

  return (
    <main className="auth-page">
      <div className="auth-background-grid" />
      <div className="floating-circle floating-circle-one" />
      <div className="floating-circle floating-circle-two" />

      <section className="auth-layout">
        <div className="auth-information-panel">
          <Logo />

          <div className="auth-information-content">
            <div className="auth-small-badge">
              <span>✓</span>
              CUSTOMER AND OWNER ACCOUNTS
            </div>

            <h1>
              Shop smarter with
              <span> Sale Kade.</span>
            </h1>

            <p>
              Customers can create an account, manage their profile and
              view their shopping information. The shop owner can access
              the administration dashboard.
            </p>

            <div className="auth-feature-list">
              <div className="auth-feature">
                <span>✓</span>

                <div>
                  <strong>Create customer accounts</strong>
                  <small>
                    Register customers using their name, phone and email.
                  </small>
                </div>
              </div>

              <div className="auth-feature">
                <span>✓</span>

                <div>
                  <strong>Secure account separation</strong>
                  <small>
                    Customers and the shop owner have different dashboards.
                  </small>
                </div>
              </div>

              <div className="auth-feature">
                <span>✓</span>

                <div>
                  <strong>Remember login details</strong>
                  <small>
                    Keep a customer or owner signed in on the device.
                  </small>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-information-footer">
            <span>🔒</span>
            <p>Sale Kade account management system</p>
          </div>
        </div>

        <div className="auth-form-panel">
          <div className="auth-card">
            <div className="mobile-auth-logo">
              <Logo />
            </div>

            <div className="account-type-switch">
              <button
                type="button"
                className={
                  accountType === "customer" ? "selected" : ""
                }
                onClick={() => changeAccountType("customer")}
              >
                <span>👤</span>
                Customer
              </button>

              <button
                type="button"
                className={accountType === "admin" ? "selected" : ""}
                onClick={() => changeAccountType("admin")}
              >
                <span>🏪</span>
                Shop Owner
              </button>
            </div>

            <div className="auth-card-heading">
              <div className="auth-heading-icon">
                {isRegister ? "✨" : "👋"}
              </div>

              <h2>
                {accountType === "admin"
                  ? "Owner login"
                  : isRegister
                    ? "Create your account"
                    : "Customer login"}
              </h2>

              <p>
                {accountType === "admin"
                  ? "Sign in to manage your Sale Kade shop."
                  : isRegister
                    ? "Register as a new Sale Kade customer."
                    : "Sign in to access your customer account."}
              </p>
            </div>

            {accountType === "customer" && (
              <div className="customer-mode-switch">
                <button
                  type="button"
                  className={
                    customerMode === "login" ? "active" : ""
                  }
                  onClick={() => changeCustomerMode("login")}
                >
                  Login
                </button>

                <button
                  type="button"
                  className={
                    customerMode === "register" ? "active" : ""
                  }
                  onClick={() => changeCustomerMode("register")}
                >
                  Create Account
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {errors.general && (
                <div className="authentication-error" role="alert">
                  <span>!</span>
                  <p>{errors.general}</p>
                </div>
              )}

              {successMessage && (
                <div className="authentication-success">
                  <span>✓</span>
                  <p>{successMessage}</p>
                </div>
              )}

              {isRegister && (
                <InputField
                  id="name"
                  label="Full name"
                  placeholder="Enter your full name"
                  value={form.name}
                  error={errors.name}
                  icon={<UserIcon />}
                  autoComplete="name"
                  onChange={(event) =>
                    updateField("name", event.target.value)
                  }
                />
              )}

              {isRegister && (
                <InputField
                  id="phone"
                  label="Phone number"
                  placeholder="Example: 0712345678"
                  value={form.phone}
                  error={errors.phone}
                  icon={<PhoneIcon />}
                  autoComplete="tel"
                  onChange={(event) =>
                    updateField("phone", event.target.value)
                  }
                />
              )}

              <InputField
                id="email"
                label="Email address"
                type="email"
                placeholder={
                  accountType === "admin"
                    ? "admin@gmail.com"
                    : "Enter your email address"
                }
                value={form.email}
                error={errors.email}
                icon={<EmailIcon />}
                autoComplete="email"
                onChange={(event) =>
                  updateField("email", event.target.value)
                }
              />

              <div className="password-label-row">
                <label htmlFor="password">Password</label>

                {!isRegister && (
                  <button
                    type="button"
                    onClick={() => setForgotPasswordOpen(true)}
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <div
                className={`input-container ${
                  errors.password ? "has-error" : ""
                }`}
              >
                <span className="input-leading-icon">
                  <LockIcon />
                </span>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                  onChange={(event) =>
                    updateField("password", event.target.value)
                  }
                />

                <button
                  type="button"
                  className="password-visibility-button"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  onClick={() =>
                    setShowPassword((currentValue) => !currentValue)
                  }
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>

              {errors.password && (
                <span className="field-error password-field-error">
                  {errors.password}
                </span>
              )}

              {isRegister && (
                <div className="confirm-password-group">
                  <InputField
                    id="confirmPassword"
                    label="Confirm password"
                    type={
                      showConfirmPassword ? "text" : "password"
                    }
                    placeholder="Enter your password again"
                    value={form.confirmPassword}
                    error={errors.confirmPassword}
                    icon={<LockIcon />}
                    autoComplete="new-password"
                    onChange={(event) =>
                      updateField(
                        "confirmPassword",
                        event.target.value
                      )
                    }
                    rightButton={
                      <button
                        type="button"
                        className="password-visibility-button"
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        onClick={() =>
                          setShowConfirmPassword(
                            (currentValue) => !currentValue
                          )
                        }
                      >
                        <EyeIcon visible={showConfirmPassword} />
                      </button>
                    }
                  />
                </div>
              )}

              {isRegister ? (
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(event) => {
                      setAcceptTerms(event.target.checked);

                      setErrors((currentErrors) => ({
                        ...currentErrors,
                        terms: "",
                      }));
                    }}
                  />

                  <span className="custom-checkbox">✓</span>

                  <span>
                    I accept the Sale Kade terms and conditions.
                  </span>
                </label>
              ) : (
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(event.target.checked)
                    }
                  />

                  <span className="custom-checkbox">✓</span>
                  <span>Remember me on this device</span>
                </label>
              )}

              {errors.terms && (
                <span className="field-error terms-error">
                  {errors.terms}
                </span>
              )}

              {isRegister && (
                <label className="checkbox-row register-remember-row">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(event.target.checked)
                    }
                  />

                  <span className="custom-checkbox">✓</span>
                  <span>Keep me signed in after registration</span>
                </label>
              )}

              <button
                type="submit"
                className="primary-auth-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loading-spinner" />
                    Please wait...
                  </>
                ) : (
                  <>
                    {accountType === "admin"
                      ? "Sign in as shop owner"
                      : isRegister
                        ? "Create customer account"
                        : "Sign in as customer"}

                    <span>→</span>
                  </>
                )}
              </button>
            </form>

            {accountType === "admin" && (
              <div className="owner-account-information">
                <span className="owner-account-avatar">H</span>

                <div>
                  <small>Shop-owner account</small>
                  <strong>Hirusha</strong>
                </div>

                <span className="verified-label">Verified</span>
              </div>
            )}

            {accountType === "customer" && !isRegister && (
              <p className="auth-bottom-message">
                Do not have an account?{" "}
                <button
                  type="button"
                  onClick={() => changeCustomerMode("register")}
                >
                  Create an account
                </button>
              </p>
            )}

            {accountType === "customer" && isRegister && (
              <p className="auth-bottom-message">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => changeCustomerMode("login")}
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      </section>

      {forgotPasswordOpen && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setForgotPasswordOpen(false);
            }
          }}
        >
          <div className="password-modal">
            <button
              type="button"
              className="modal-close-button"
              aria-label="Close"
              onClick={() => setForgotPasswordOpen(false)}
            >
              ×
            </button>

            <div className="modal-key-icon">🔑</div>

            <h3>Password recovery</h3>

            <p>
              Email password recovery needs a backend email service.
              This local version cannot send recovery emails yet.
            </p>

            {accountType === "admin" && (
              <div className="owner-login-hint">
                <span>Owner email</span>
                <strong>admin@gmail.com</strong>
              </div>
            )}

            <button
              type="button"
              className="modal-main-button"
              onClick={() => setForgotPasswordOpen(false)}
            >
              Return to login
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function CustomerDashboard({ user, onLogout }) {
  const [activeMenu, setActiveMenu] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const firstName = user.name?.split(" ")[0] || "Customer";

  const navigationItems = [
    "Home",
    "Products",
    "My Orders",
    "Wishlist",
    "My Profile",
  ];

  return (
    <main className="customer-dashboard">
      <header className="customer-header">
        <Logo />

        <nav
          className={`customer-navigation ${
            mobileMenuOpen ? "navigation-open" : ""
          }`}
        >
          {navigationItems.map((item) => (
            <button
              type="button"
              key={item}
              className={activeMenu === item ? "active" : ""}
              onClick={() => {
                setActiveMenu(item);
                setMobileMenuOpen(false);
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="customer-header-actions">
          <button type="button" className="customer-cart-button">
            🛒
            <span>0</span>
          </button>

          <div className="customer-profile-summary">
            <span>{firstName.charAt(0).toUpperCase()}</span>

            <div>
              <strong>{firstName}</strong>
              <small>Customer</small>
            </div>
          </div>

          <button
            type="button"
            className="customer-logout-button"
            onClick={onLogout}
          >
            Logout
          </button>

          <button
            type="button"
            className="customer-mobile-menu"
            aria-label="Open navigation"
            onClick={() =>
              setMobileMenuOpen((currentValue) => !currentValue)
            }
          >
            ☰
          </button>
        </div>
      </header>

      <section className="customer-page-content">
        <div className="customer-hero">
          <div className="customer-hero-copy">
            <span className="customer-hero-label">
              WELCOME TO SALE KADE
            </span>

            <h1>
              Hello, {firstName}! 👋
              <span> Start shopping today.</span>
            </h1>

            <p>
              Browse our products, save your favourites and manage your
              shopping account from one place.
            </p>

            <button
              type="button"
              onClick={() => setActiveMenu("Products")}
            >
              Explore products
              <span>→</span>
            </button>
          </div>

          <div className="customer-hero-art">
            <div className="shopping-bag">
              <div className="shopping-bag-handle" />
              <span>🛍️</span>
            </div>

            <div className="floating-product product-one">🎧</div>
            <div className="floating-product product-two">⌚</div>
            <div className="floating-product product-three">📱</div>
          </div>
        </div>

        <div className="customer-summary-grid">
          <article>
            <span className="customer-summary-icon">📦</span>

            <div>
              <small>Total orders</small>
              <strong>0</strong>
              <p>Your completed and active orders</p>
            </div>
          </article>

          <article>
            <span className="customer-summary-icon">❤️</span>

            <div>
              <small>Wishlist items</small>
              <strong>0</strong>
              <p>Products saved for later</p>
            </div>
          </article>

          <article>
            <span className="customer-summary-icon">🏠</span>

            <div>
              <small>Saved addresses</small>
              <strong>0</strong>
              <p>Your delivery locations</p>
            </div>
          </article>
        </div>

        <div className="customer-content-grid">
          <section className="featured-products-section">
            <div className="section-heading">
              <div>
                <h2>Featured products</h2>
                <p>Popular products selected for you</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveMenu("Products")}
              >
                View all
              </button>
            </div>

            <div className="featured-product-grid">
              {featuredProducts.map((product) => (
                <article className="featured-product-card" key={product.id}>
                  <button
                    type="button"
                    className="product-wishlist-button"
                    aria-label={`Add ${product.name} to wishlist`}
                  >
                    ♡
                  </button>

                  <div className="product-image-area">
                    <span>{product.icon}</span>
                  </div>

                  <small>{product.category}</small>
                  <h3>{product.name}</h3>

                  <div className="product-card-footer">
                    <strong>{product.price}</strong>

                    <button type="button">Add</button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="customer-account-card">
            <div className="customer-account-header">
              <span>{firstName.charAt(0).toUpperCase()}</span>

              <div>
                <h3>{user.name}</h3>
                <p>Sale Kade customer</p>
              </div>
            </div>

            <div className="customer-account-details">
              <div>
                <small>Email address</small>
                <strong>{user.email}</strong>
              </div>

              <div>
                <small>Phone number</small>
                <strong>{user.phone || "Not added"}</strong>
              </div>

              <div>
                <small>Account status</small>
                <strong className="active-account-status">
                  Active customer
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="edit-profile-button"
              onClick={() => setActiveMenu("My Profile")}
            >
              Edit profile
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
}

function AdminDashboard({ user, onLogout }) {
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const menuItems = [
    { icon: "⌂", name: "Dashboard" },
    { icon: "📦", name: "Products" },
    { icon: "🛒", name: "Orders" },
    { icon: "👥", name: "Customers" },
    { icon: "📊", name: "Reports" },
    { icon: "⚙️", name: "Settings" },
  ];

  return (
    <main className="admin-dashboard">
      <aside
        className={`admin-sidebar ${
          mobileSidebarOpen ? "sidebar-open" : ""
        }`}
      >
        <div className="admin-sidebar-logo">
          <Logo />
        </div>

        <nav className="admin-menu">
          <span className="admin-menu-label">MAIN MENU</span>

          {menuItems.map((item) => (
            <button
              type="button"
              key={item.name}
              className={activeMenu === item.name ? "active" : ""}
              onClick={() => {
                setActiveMenu(item.name);
                setMobileSidebarOpen(false);
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="admin-owner-card">
          <span>H</span>

          <div>
            <strong>{user.name}</strong>
            <small>Shop Owner</small>
          </div>
        </div>

        <button
          type="button"
          className="admin-logout-button"
          onClick={onLogout}
        >
          ↪ Logout
        </button>
      </aside>

      {mobileSidebarOpen && (
        <button
          type="button"
          className="admin-sidebar-overlay"
          aria-label="Close menu"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <section className="admin-main-content">
        <header className="admin-top-header">
          <button
            type="button"
            className="admin-mobile-menu-button"
            onClick={() => setMobileSidebarOpen(true)}
          >
            ☰
          </button>

          <div className="admin-search">
            <span>⌕</span>
            <input type="search" placeholder="Search dashboard..." />
          </div>

          <div className="admin-header-profile">
            <button type="button" className="notification-button">
              🔔
              <span />
            </button>

            <div className="admin-profile-avatar">H</div>

            <div>
              <strong>Hirusha</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        <div className="admin-page-body">
          <div className="admin-page-heading">
            <div>
              <span>SALE KADE ADMIN</span>
              <h1>{activeMenu}</h1>

              <p>
                Welcome back, Hirusha. Manage your Sale Kade shop.
              </p>
            </div>

            <button type="button" className="admin-add-product-button">
              ＋ Add new product
            </button>
          </div>

          <div className="admin-statistics-grid">
            {adminStatistics.map((statistic) => (
              <article key={statistic.title}>
                <span className="admin-statistic-icon">
                  {statistic.icon}
                </span>

                <div>
                  <small>{statistic.title}</small>
                  <strong>{statistic.value}</strong>
                  <p>{statistic.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="admin-dashboard-grid">
            <section className="admin-panel admin-sales-panel">
              <div className="admin-panel-heading">
                <div>
                  <h2>Sales overview</h2>
                  <p>Monthly shop performance</p>
                </div>

                <select defaultValue="This month">
                  <option>This month</option>
                  <option>Last month</option>
                  <option>This year</option>
                </select>
              </div>

              <div className="sales-chart">
                <div className="chart-labels">
                  <span>300K</span>
                  <span>225K</span>
                  <span>150K</span>
                  <span>75K</span>
                  <span>0</span>
                </div>

                <div className="chart-bars">
                  <div>
                    <span style={{ height: "44%" }} />
                    <small>Jan</small>
                  </div>

                  <div>
                    <span style={{ height: "61%" }} />
                    <small>Feb</small>
                  </div>

                  <div>
                    <span style={{ height: "52%" }} />
                    <small>Mar</small>
                  </div>

                  <div>
                    <span style={{ height: "78%" }} />
                    <small>Apr</small>
                  </div>

                  <div>
                    <span style={{ height: "68%" }} />
                    <small>May</small>
                  </div>

                  <div>
                    <span style={{ height: "89%" }} />
                    <small>Jun</small>
                  </div>
                </div>
              </div>
            </section>

            <section className="admin-panel">
              <div className="admin-panel-heading">
                <div>
                  <h2>Recent activity</h2>
                  <p>Latest shop updates</p>
                </div>
              </div>

              <div className="admin-activity-list">
                <div>
                  <span>🛒</span>

                  <p>
                    <strong>New order received</strong>
                    <small>Order #SK-1024 was placed.</small>
                    <em>5 minutes ago</em>
                  </p>
                </div>

                <div>
                  <span>✅</span>

                  <p>
                    <strong>Order completed</strong>
                    <small>Order #SK-1019 was completed.</small>
                    <em>32 minutes ago</em>
                  </p>
                </div>

                <div>
                  <span>👤</span>

                  <p>
                    <strong>New customer registered</strong>
                    <small>A new customer account was created.</small>
                    <em>1 hour ago</em>
                  </p>
                </div>

                <div>
                  <span>📦</span>

                  <p>
                    <strong>Product stock updated</strong>
                    <small>Three product quantities changed.</small>
                    <em>2 hours ago</em>
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}

function App() {
  const [currentUser, setCurrentUser] = useState(() => getSavedUser());

  const handleLogout = () => {
    clearUserSession();
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <AuthPage onAuthenticated={setCurrentUser} />;
  }

  if (currentUser.role === "admin") {
    return (
      <AdminDashboard
        user={currentUser}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <CustomerDashboard
      user={currentUser}
      onLogout={handleLogout}
    />
  );
}

export default App;