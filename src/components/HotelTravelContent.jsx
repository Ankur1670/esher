"use client";

import { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export default function HotelTravelContent({ data }) {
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
    <section className="hotel-section">
      <div className="hotel-container">

        <div className="hotel-form-card">

          <div className="hotel-form-header">
            <h4>{data.form.title}</h4>
          </div>

          <form className="hotel-form" onSubmit={handleSubmit}>

            {data.form.fields.map((field, i) => (
              <div
                key={i}
                className={`hotel-form-group ${field.full ? "full" : ""}`}
              >
                <label>{field.label}</label>

                {field.type === "select" ? (
                  <select>
                    <option>Select</option>
                  </select>
                ) : (
                  <input type={field.type} />
                )}
              </div>
            ))}

            {/* REAL RECAPTCHA */}
            <div className="captcha-wrapper">
              <ReCAPTCHA
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                ref={recaptchaRef}
              />
            </div>

            <button type="submit" className="hotel-submit-btn">
              SUBMIT
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}