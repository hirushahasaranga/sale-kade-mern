import { useEffect, useState } from "react";

import AuthPage from "./components/AuthPage";
import CustomerDashboard from "./components/CustomerDashboard";
import AdminDashboard from "./components/AdminDashboard";

import {
  STORAGE_KEY,
  loadProducts,
} from "./data/products";

import "./App.css";

const CURRENT_USER_KEY = "saleKadeCurrentUser";

function loadCurrentUser() {
  try {
    const savedUser = localStorage.getItem(
      CURRENT_USER_KEY
    );

    if (!savedUser) {
      return null;
    }

    return JSON.parse(savedUser);
  } catch (error) {
    console.error(
      "Unable to load the current user:",
      error
    );

    return null;
  }
}

export default function App() {
  const [currentUser, setCurrentUser] =
    useState(loadCurrentUser);

  const [currentView, setCurrentView] =
    useState("admin");

  const [products, setProducts] =
    useState(loadProducts);

  const [cartCount, setCartCount] =
    useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(products)
      );
    } catch (error) {
      console.error(
        "Unable to save products:",
        error
      );
    }
  }, [products]);

  function handleAuthenticated(user) {
    try {
      localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(user)
      );

      setCurrentUser(user);

      if (user.role === "admin") {
        setCurrentView("admin");
      } else {
        setCurrentView("customer");
      }
    } catch (error) {
      console.error(
        "Unable to save the logged-in user:",
        error
      );
    }
  }

  function handleLogout() {
    localStorage.removeItem(CURRENT_USER_KEY);

    setCurrentUser(null);
    setCurrentView("admin");
    setCartCount(0);
  }

  function addToCart(product) {
    if (Number(product.stock) <= 0) {
      return;
    }

    setCartCount(
      (currentCount) => currentCount + 1
    );
  }

  /*
    This section displays the login page
    when nobody is logged in.
  */
  if (!currentUser) {
    return (
      <AuthPage
        onAuthenticated={handleAuthenticated}
      />
    );
  }

  /*
    This section displays the admin dashboard
    when the logged-in user is an admin.
  */
  if (
    currentUser.role === "admin" &&
    currentView === "admin"
  ) {
    return (
      <div className="authenticated-app">
        <div className="account-toolbar">
          <div>
            <strong>{currentUser.name}</strong>
            <span>Shop Owner</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

        <AdminDashboard
          products={products}
          setProducts={setProducts}
          onClose={() =>
            setCurrentView("customer")
          }
        />
      </div>
    );
  }

  /*
    This section displays the customer dashboard.
    Customers see it after logging in.
    Admins can also open it as a shop preview.
  */
  return (
    <div className="authenticated-app">
      <div className="account-toolbar">
        <div>
          <strong>{currentUser.name}</strong>

          <span>
            {currentUser.role === "admin"
              ? "Shop Preview"
              : "Customer"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <CustomerDashboard
        products={products}
        cartCount={cartCount}
        onAddToCart={addToCart}
        onOpenAdmin={() => {
          if (currentUser.role === "admin") {
            setCurrentView("admin");
            return;
          }

          window.alert(
            "Only the shop owner can access the admin dashboard."
          );
        }}
      />
    </div>
  );
}
//cd "H:\Sale Kade\sale-kade-mern"
//cd client
//npm install
//npm run dev