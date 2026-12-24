import { useState } from "react";
import {
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Fingerprint,
  Headphones,
  Sparkles,
  CheckCircle2,
  Star,
} from "lucide-react";
import "./index.css";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Please enter your email address and password.");
      return;
    }

    setLoading(true);

    try {
      /*
       * BACKEND INTEGRATION:
       * Connect your existing login API here.
       * Use the exact endpoint, request body and response
       * format provided by your backend.
       */
      setMessage("Login API integration is pending.");
    } catch {
      setMessage("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="emerald-page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />

      <header className="topbar">
        <a href="#" className="brand">
          <span className="brand-symbol">
            <ShieldCheck size={25} />
            <span className="brand-symbol-star">✦</span>
          </span>
          <span className="brand-copy">
            <strong>STAR</strong>
            <small>INSURANCE</small>
          </span>
        </a>

        <div className="topbar-center">
          <span className="topbar-line" />
          <span>TRUST · SECURITY · EXCELLENCE</span>
          <span className="topbar-line" />
        </div>

        <div className="topbar-secure">
          <Fingerprint size={17} />
          <span>SECURE PORTAL</span>
        </div>
      </header>

      <section className="executive-layout">
        {/* LEFT: BRAND EXPERIENCE */}
        <section className="brand-section">
          <div className="brand-kicker">
            <span className="kicker-star">✦</span>
            YOUR TRUSTED INSURANCE PARTNER
          </div>

          <h1>
            Protecting
            <br />
            <span>what matters.</span>
            <br />
            Empowering
            <br />
            <span>every future.</span>
          </h1>

          <p className="brand-description">
            A smarter way to manage your insurance network.
            Bringing people, policies and performance together
            through one secure platform.
          </p>

          <div className="brand-benefits">
            <div className="benefit-item">
              <span className="benefit-icon"><CheckCircle2 size={17} /></span>
              <span>Intelligent agent management</span>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon"><CheckCircle2 size={17} /></span>
              <span>Transparent commission operations</span>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon"><CheckCircle2 size={17} /></span>
              <span>Secure document verification</span>
            </div>
          </div>

          <div className="brand-signature">
            <span className="signature-star">✦</span>
            <span>BUILT ON TRUST. DRIVEN BY EXCELLENCE.</span>
          </div>

          <div className="decorative-emblem" aria-hidden="true">
            <div className="emblem-orbit orbit-a" />
            <div className="emblem-orbit orbit-b" />
            <div className="emblem-orbit orbit-c" />
            <div className="emblem-core">
              <div className="emblem-shield">
                <ShieldCheck size={90} strokeWidth={1.15} />
                <Star className="emblem-star" size={25} fill="currentColor" />
              </div>
            </div>
            <span className="emblem-spark spark-a">✦</span>
            <span className="emblem-spark spark-b">✧</span>
            <span className="emblem-spark spark-c">✦</span>
            <span className="emblem-spark spark-d">✧</span>
          </div>
        </section>

        {/* RIGHT: LOGIN */}
        <section className="login-section">
          <div className="login-card">
            <div className="card-top">
              <div className="card-mini-logo">
                <ShieldCheck size={20} />
              </div>
              <span>STAR ACCOUNT ACCESS</span>
              <span className="status-indicator" />
            </div>

            <div className="login-intro">
              <span className="intro-label">WELCOME BACK</span>
              <h2>Sign in to your<br /><span>workspace.</span></h2>
              <p>Enter your credentials to securely continue.</p>
            </div>

            <form onSubmit={handleLogin}>
              <div className="field-group">
                <label htmlFor="email">Email address</label>
                <div className="field-control">
                  <Mail size={18} />
                  <input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <div className="field-heading">
                  <label htmlFor="password">Password</label>
                  <button
                    type="button"
                    className="forgot-link"
                    onClick={() =>
                      setMessage("Connect your existing forgot-password flow here.")
                    }
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="field-control">
                  <LockKeyhole size={18} />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    className="password-eye"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <label className="remember-control">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="custom-check"><CheckCircle2 size={13} /></span>
                <span>Remember me</span>
              </label>

              {message && (
                <div className="login-message" role="alert">
                  {message}
                </div>
              )}

              <button className="submit-button" type="submit" disabled={loading}>
                <span>{loading ? "Signing in..." : "Sign in securely"}</span>
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="card-divider">
              <span />
              <small>AUTHORIZED PERSONNEL ONLY</small>
              <span />
            </div>

            <div className="support-row">
              <div className="support-icon"><Headphones size={18} /></div>
              <div>
                <span>Need assistance?</span>
                <a href="mailto:support@starinsurance.com">Contact STAR support</a>
              </div>
              <Sparkles className="support-spark" size={17} />
            </div>
          </div>

          <div className="login-caption">
            <Fingerprint size={14} />
            <span>YOUR INFORMATION IS PROTECTED</span>
          </div>
        </section>
      </section>

      <footer className="page-footer">
        <span>© 2026 STAR INSURANCE. ALL RIGHTS RESERVED.</span>
        <div className="footer-links">
          <a href="#privacy">PRIVACY</a>
          <span className="footer-dot">·</span>
          <a href="#terms">TERMS</a>
        </div>
        <span className="footer-tagline">PROTECT · MANAGE · GROW</span>
      </footer>
    </main>
  );
}