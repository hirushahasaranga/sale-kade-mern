import { useState } from "react";
import "./AuthPage.css";

const DEMO_USERS = {
  customer: {
    id: "customer-demo",
    name: "Demo Customer",
    role: "customer",
  },
  admin: {
    id: "admin-demo",
    name: "Sale Kade Admin",
    role: "admin",
  },
};

export default function AuthPage({ onAuthenticated }) {
  const [accountType, setAccountType] = useState("customer");
  const isAdmin = accountType === "admin";

  function enterDemo() {
    onAuthenticated(DEMO_USERS[accountType]);
  }

  return (
    <main className="sk-auth-page">
      <div className="sk-auth-orb sk-auth-orb-one" />
      <div className="sk-auth-orb sk-auth-orb-two" />

      <section className="sk-auth-layout">
        <aside className="sk-auth-showcase">
          <div className="sk-auth-brand">
            <span className="sk-auth-logo">S</span>

            <span>
              <strong>Sale Kade</strong>
              <small>Everything you need</small>
            </span>
          </div>

          <div className="sk-auth-showcase-copy">
            <span className="sk-auth-eyebrow">
              FRONTEND DEMONSTRATION
            </span>

            <h1>
              Shop simply.
              <br />
              Manage easily.
            </h1>

            <p>
              Explore a demonstration storefront and inventory
              dashboard. No personal information is required.
            </p>
          </div>

          <div className="sk-auth-features">
            <article>
              <span>01</span>
              <div>
                <strong>Discover products</strong>
                <p>Browse goods, arrivals and offers.</p>
              </div>
            </article>

            <article>
              <span>02</span>
              <div>
                <strong>Try the storefront</strong>
                <p>Preview the customer shopping experience.</p>
              </div>
            </article>

            <article>
              <span>03</span>
              <div>
                <strong>Explore admin tools</strong>
                <p>Manage demonstration inventory locally.</p>
              </div>
            </article>
          </div>

          <div className="sk-auth-mini-stats">
            <div>
              <strong>Demo</strong>
              <span>Project</span>
            </div>
            <div>
              <strong>Local</strong>
              <span>Data</span>
            </div>
            <div>
              <strong>0</strong>
              <span>Credentials</span>
            </div>
          </div>
        </aside>

        <section className="sk-auth-card">
          <div className="sk-auth-mobile-brand">
            <span className="sk-auth-logo">S</span>
            <span>
              <strong>Sale Kade</strong>
              <small>Frontend demo</small>
            </span>
          </div>

          <div className="sk-account-switch">
            <button
              type="button"
              className={!isAdmin ? "is-active" : ""}
              onClick={() => setAccountType("customer")}
            >
              Storefront
            </button>

            <button
              type="button"
              className={isAdmin ? "is-active" : ""}
              onClick={() => setAccountType("admin")}
            >
              Admin Demo
            </button>
          </div>

          <div className="sk-auth-heading">
            <span className="sk-auth-eyebrow">
              NO SIGN-IN REQUIRED
            </span>

            <h2>
              {isAdmin
                ? "Explore the admin demo"
                : "Explore the storefront"}
            </h2>

            <p>
              {isAdmin
                ? "Open the demonstration product and inventory dashboard. Changes stay in this browser."
                : "Browse the demonstration shop without entering an email, password or payment information."}
            </p>
          </div>

          <button
            className="sk-auth-submit"
            type="button"
            onClick={enterDemo}
          >
            {isAdmin
              ? "Open Admin Demo"
              : "Open Storefront Demo"}
            <span aria-hidden="true">→</span>
          </button>

          <div className="sk-admin-demo">
            <div>
              <strong>Safe demonstration</strong>
              <span>
                Sale Kade does not request or transmit credentials,
                payment details or personal information.
              </span>
            </div>
          </div>

          <p className="sk-auth-footer">
            Demo project only. Product changes are stored locally
            on this device.
          </p>
        </section>
      </section>
    </main>
  );
}
