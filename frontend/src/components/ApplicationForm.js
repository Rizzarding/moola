// ================================================================
// src/components/ApplicationForm.js
// ================================================================

import React, { useState } from "react";

// ----------------------------------------------------------------
// Styles for the form (scoped to this component)
// ----------------------------------------------------------------
const styles = `
  .form-wrapper {
    position: relative;
    z-index: 1;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* ---- HEADER ---- */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px 40px;
    border-bottom: 1px solid var(--color-border);
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
  }

  .logo-mark {
    width: 36px;
    height: 36px;
    background: var(--color-accent);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: #0a0f0d;
    font-weight: 700;
    flex-shrink: 0;
  }

  .logo-text {
    font-family: var(--font-display);
    font-size: 22px;
    color: var(--color-text);
    letter-spacing: 0.02em;
  }

  .header-badge {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--color-text-muted);
    border: 1px solid var(--color-border);
    padding: 4px 12px;
    border-radius: 20px;
  }

  /* ---- MAIN CONTENT ---- */
  .form-main {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    max-width: 1100px;
    width: 100%;
    margin: 0 auto;
    padding: 60px 40px;
    gap: 80px;
    align-items: start;
  }

  @media (max-width: 768px) {
    .form-main { grid-template-columns: 1fr; gap: 40px; padding: 40px 24px; }
    .header { padding: 20px 24px; }
  }

  /* ---- LEFT SIDE: Hero copy ---- */
  .hero {
    position: sticky;
    top: 60px;
  }

  .hero-eyebrow {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-accent-dim);
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .hero-eyebrow::before {
    content: '';
    display: inline-block;
    width: 20px;
    height: 1px;
    background: var(--color-accent-dim);
  }

  .hero-headline {
    font-family: var(--font-display);
    font-size: clamp(36px, 4vw, 52px);
    line-height: 1.1;
    color: var(--color-text);
    margin-bottom: 20px;
  }

  .hero-headline em {
    font-style: italic;
    color: var(--color-accent);
  }

  .hero-body {
    font-size: 15px;
    color: var(--color-text-muted);
    line-height: 1.7;
    margin-bottom: 40px;
    max-width: 380px;
  }

  .hero-features {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .hero-features li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    color: var(--color-text-muted);
  }

  .hero-features li::before {
    content: '✦';
    color: var(--color-accent);
    font-size: 10px;
    flex-shrink: 0;
  }

  /* ---- RIGHT SIDE: Form card ---- */
  .form-card {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    padding: 40px;
    animation: fadeUp 0.6s ease forwards;
  }

  .form-section-title {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--color-accent-dim);
    margin: 28px 0 16px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--color-border);
  }

  .form-section-title:first-child {
    margin-top: 0;
  }

  /* Input rows */
  .input-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .input-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 16px;
  }

  .input-group.full-width {
    grid-column: 1 / -1;
  }

  label {
    font-size: 12px;
    font-weight: 500;
    color: var(--color-text-muted);
    letter-spacing: 0.04em;
  }

  .required-star {
    color: var(--color-accent);
    margin-left: 2px;
  }

  input {
    width: 100%;
    background: var(--color-bg);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    color: var(--color-text);
    font-family: var(--font-body);
    font-size: 14px;
    outline: none;
    transition: border-color var(--transition), box-shadow var(--transition);
  }

  input:focus {
    border-color: var(--color-accent-dim);
    box-shadow: 0 0 0 3px rgba(181, 240, 192, 0.08);
  }

  input.error-input {
    border-color: var(--color-error);
  }

  input::placeholder {
    color: #3a4f3f;
  }

  .field-error {
    font-size: 11px;
    color: var(--color-error);
    margin-top: 2px;
  }

  .field-hint {
    font-size: 11px;
    color: var(--color-text-muted);
    margin-top: 2px;
    opacity: 0.7;
  }

  /* Submit button */
  .submit-btn {
    width: 100%;
    margin-top: 8px;
    padding: 14px;
    background: var(--color-accent);
    color: #0a0f0d;
    border: none;
    border-radius: var(--radius-sm);
    font-family: var(--font-body);
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity var(--transition), transform var(--transition);
    letter-spacing: 0.02em;
  }

  .submit-btn:hover:not(:disabled) {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  .submit-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Global/API error banner */
  .api-error-banner {
    background: rgba(248, 113, 113, 0.1);
    border: 1px solid rgba(248, 113, 113, 0.3);
    border-radius: var(--radius-sm);
    padding: 12px 16px;
    font-size: 13px;
    color: var(--color-error);
    margin-top: 16px;
  }

  /* Loading spinner */
  .loading-spinner {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid rgba(10, 15, 13, 0.3);
    border-top-color: #0a0f0d;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    vertical-align: middle;
    margin-right: 8px;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  /* Footer */
  .form-footer {
    text-align: center;
    padding: 20px;
    font-size: 11px;
    color: var(--color-text-muted);
    border-top: 1px solid var(--color-border);
    opacity: 0.6;
  }
`;

// ================================================================
// Field Component — defined OUTSIDE ApplicationForm
// ================================================================
// By keeping this outside, React treats it as a stable component
// and won't recreate it on every keystroke. This fixes the bug
// where inputs lost focus after typing each character.
//
// It receives formData, fieldErrors, and handleChange as props
// so it can still read and update the form state.
// ================================================================
const Field = ({
  label,
  name,
  placeholder,
  hint,
  type = "text",
  required = true,
  formData,
  fieldErrors,
  handleChange,
}) => (
  <div className="input-group">
    <label htmlFor={name}>
      {label}
      {required && <span className="required-star">*</span>}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      value={formData[name]}
      onChange={handleChange}
      className={fieldErrors[name] ? "error-input" : ""}
      autoComplete="off"
    />
    {hint && !fieldErrors[name] && <span className="field-hint">{hint}</span>}
    {fieldErrors[name] && (
      <span className="field-error">⚠ {fieldErrors[name]}</span>
    )}
  </div>
);

// ================================================================
// ApplicationForm Component
// ================================================================
export default function ApplicationForm({ onResult }) {
  const [formData, setFormData] = useState({
    name_first: "",
    name_last: "",
    address_line_1: "",
    address_line_2: "",
    address_city: "",
    address_state: "",
    address_postal_code: "",
    address_country_code: "US",
    document_ssn: "",
    email_address: "",
    birth_date: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };
const handleDateChange = (e) => {
  const raw = e.target.value.replace(/\D/g, "");
  const capped = raw.slice(0, 8);

  let formatted = capped;
  if (capped.length > 4) {
    formatted = capped.slice(0, 4) + "-" + capped.slice(4);
  }
  if (capped.length > 6) {
    formatted = capped.slice(0, 4) + "-" + capped.slice(4, 6) + "-" + capped.slice(6);
  }

  setFormData((prev) => ({ ...prev, birth_date: formatted }));
  if (fieldErrors.birth_date) {
    setFieldErrors((prev) => ({ ...prev, birth_date: "" }));
  }
};
  const validate = () => {
    const errors = {};
    if (!formData.name_first.trim()) errors.name_first = "First name is required.";
    if (!formData.name_last.trim()) errors.name_last = "Last name is required.";
    if (!formData.address_line_1.trim()) errors.address_line_1 = "Address is required.";
    if (!formData.address_city.trim()) errors.address_city = "City is required.";
    if (!/^[A-Z]{2}$/.test(formData.address_state.toUpperCase())) {
      errors.address_state = "Must be a 2-letter state code (e.g. NY).";
    }
    if (!/^\d{5}$/.test(formData.address_postal_code)) {
      errors.address_postal_code = "Must be a 5-digit zip code.";
    }
    if (!/^\d{9}$/.test(formData.document_ssn)) {
      errors.document_ssn = "Must be exactly 9 digits, no dashes.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email_address)) {
      errors.email_address = "Please enter a valid email address.";
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(formData.birth_date)) {
      errors.birth_date = "Use format YYYY-MM-DD (e.g. 1990-04-15).";
    }
    return errors;
  };

  const handleSubmit = async () => {
    setApiError("");
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setIsLoading(true);
    const payload = {
      ...formData,
      address_state: formData.address_state.toUpperCase(),
    };
    try {
      const response = await fetch("http://localhost:3001/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) {
        setApiError(data.error || "Something went wrong. Please try again.");
        return;
      }
      onResult(data.outcome, formData.name_first);
    } catch (err) {
      setApiError(
        "Could not connect to the server. Make sure the backend is running on port 3001."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Shared props passed down to every Field instance
  const fieldProps = { formData, fieldErrors, handleChange };

  // ----------------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------------
  return (
    <>
      <style>{styles}</style>

      <div className="form-wrapper">
        {/* Header */}
        <header className="header">
          <div className="logo">
            <div className="logo-mark">M</div>
            <span className="logo-text">Moola</span>
          </div>
          <span className="header-badge">Account Application</span>
        </header>

        {/* Main content */}
        <main className="form-main">
          {/* Left: Hero copy */}
          <div className="hero fade-up">
            <p className="hero-eyebrow">New Account</p>
            <h1 className="hero-headline">
              Banking that<br />
              works <em>for you</em>
            </h1>
            <p className="hero-body">
              Open your Moola account in minutes. No hidden fees,
              no nonsense — just smart, straightforward banking
              built around your life.
            </p>
            <ul className="hero-features">
              <li>No minimum balance requirements</li>
              <li>Instant account decisions</li>
              <li>256-bit encryption on all transactions</li>
              <li>FDIC insured up to $250,000</li>
            </ul>
          </div>

          {/* Right: Application form */}
          <div className="form-card">
            {/* Personal Information */}
            <p className="form-section-title">Personal Information</p>

            <div className="input-row">
              <Field label="First Name" name="name_first" placeholder="John" {...fieldProps} />
              <Field label="Last Name" name="name_last" placeholder="Smith" {...fieldProps} />
            </div>

            <Field
              label="Email Address"
              name="email_address"
              type="email"
              placeholder="js@example.com"
              {...fieldProps}
            />

            <div className="input-row">
              <div className="input-group">
  <label htmlFor="birth_date">
    Date of Birth<span className="required-star">*</span>
  </label>
  <input
    id="birth_date"
    name="birth_date"
    placeholder="YYYY-MM-DD"
    value={formData.birth_date}
    onChange={handleDateChange}
    className={fieldErrors.birth_date ? "error-input" : ""}
    maxLength={10}
    autoComplete="off"
  />
  {!fieldErrors.birth_date && (
    <span className="field-hint">Type digits — dashes added automatically</span>
  )}
  {fieldErrors.birth_date && (
    <span className="field-error">⚠ {fieldErrors.birth_date}</span>
  )}
</div>
              <Field
                label="Social Security Number"
                name="document_ssn"
                placeholder="123456789"
                hint="Enter 9 digits without dashes"
                {...fieldProps}
              />
            </div>

            {/* Address */}
            <p className="form-section-title">Home Address</p>

            <div className="input-group">
              <label htmlFor="address_line_1">
                Address Line 1<span className="required-star">*</span>
              </label>
              <input
                id="address_line_1"
                name="address_line_1"
                placeholder="123 Main Street"
                value={formData.address_line_1}
                onChange={handleChange}
                className={fieldErrors.address_line_1 ? "error-input" : ""}
              />
              {fieldErrors.address_line_1 && (
                <span className="field-error">⚠ {fieldErrors.address_line_1}</span>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="address_line_2">
                Address Line 2
                <span style={{ color: "var(--color-text-muted)", fontSize: "11px", marginLeft: "6px" }}>
                  (optional)
                </span>
              </label>
              <input
                id="address_line_2"
                name="address_line_2"
                placeholder="Apt 4B"
                value={formData.address_line_2}
                onChange={handleChange}
              />
            </div>

            <div className="input-row">
              <Field label="City" name="address_city" placeholder="New York" {...fieldProps} />
              <Field
                label="State"
                name="address_state"
                placeholder="NY"
                hint="2-letter code"
                {...fieldProps}
              />
            </div>

            <div className="input-row">
              <Field
                label="ZIP Code"
                name="address_postal_code"
                placeholder="10001"
                hint="5 digits"
                {...fieldProps}
              />
              <div className="input-group">
                <label>Country</label>
                <input value="US" readOnly style={{ opacity: 0.5, cursor: "not-allowed" }} />
                <span className="field-hint">US only at this time</span>
              </div>
            </div>

            {/* Submit */}
            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="loading-spinner" />
                  Reviewing your application...
                </>
              ) : (
                "Apply Now →"
              )}
            </button>

            {/* API error message */}
            {apiError && (
              <div className="api-error-banner">
                ⚠ {apiError}
              </div>
            )}
          </div>
        </main>

        <footer className="form-footer">
          © 2025 Moola Financial, Inc. — Alloy Test Assessment by Michelle Nye.
        </footer>
      </div>
    </>
  );
}
