"use client";

import { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function ExhibitorContent({ data }) {
  const recaptchaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const token = recaptchaRef.current.getValue();
    if (!token) {
      alert("Please verify reCAPTCHA");
      return;
    }

    console.log("Captcha Token:", token);
  };

  return (
    <section className="exhibitor-section">
      <div className="exhibitor-container">

        {/* LEFT FORM */}
        <div className="exhibitor-form-card">

          <div className="exhibitor-form-header">
            <h4>{data.form.title}</h4>
          </div>

          <form className="exhibitor-form" onSubmit={handleSubmit}>
            {data.form.fields.map((field, i) => (
              <div
                key={i}
                className={`exhibitor-form-group ${field.full ? "full" : ""}`}
              >
                <label>{field.label}</label>

                {field.type === "select" ? (
                  <select>
                    <option>Select</option>
                  </select>
                ) : field.type === "textarea" ? (
                  <textarea rows="4"></textarea>
                ) : (
                  <input type={field.type} />
                )}
              </div>
            ))}

            <div className="captcha-wrapper">
              <ReCAPTCHA
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                ref={recaptchaRef}
              />
            </div>

            <button type="submit" className="exhibitor-submit-btn">
              SUBMIT
            </button>
          </form>
        </div>

        {/* RIGHT CONTENT */}
        <div className="exhibitor-content">

          <span className="hero-label">{data.heroLabel}</span>
          <h2>{data.title}</h2>

          {data.description.map((text, i) => (
            <p key={i}>{text}</p>
          ))}

          <div className="exhibitor-image">
            <img src={data.image} alt="Exhibitor" />
          </div>

        </div>
      </div>
    </section>
  );
}