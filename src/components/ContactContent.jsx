"use client";

import { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { FiSend } from "react-icons/fi";

export default function ContactContent({ data }) {
  const recaptchaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const token = recaptchaRef.current.getValue();
    if (!token) {
      alert("Please verify reCAPTCHA");
      return;
    }

    console.log("Submitted");
  };

  return (
    <section className="contact-section">
      <div className="container">

        <div className="row contact-row">

          {/* LEFT SIDE (COL-6) */}
          <div className="col-lg-6 contact-left">

            <p className="small-title">{data.left.smallTitle}</p>
            <h2 className="main-title">{data.left.title}</h2>

            <div className="form-box">
              <form onSubmit={handleSubmit} className="contact-form">

                {data.left.fields.map((field, index) => (
                  <div
                    key={index}
                    className={`form-group ${field.full ? "full" : ""}`}
                  >
                    {field.type === "textarea" ? (
                      <textarea placeholder={field.placeholder}></textarea>
                    ) : field.type === "select" ? (
                      <select>
                        <option>{field.placeholder}</option>
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                      />
                    )}
                  </div>
                ))}

                <div className="form-group full captcha-wrapper">
                  <ReCAPTCHA
                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                    ref={recaptchaRef}
                  />
                </div>

                <div className="form-group full submit-wrapper">
                  <button type="submit" className="submit-btn">
                    {data.left.submitText}
                  </button>
                </div>

              </form>
            </div>
          </div>

          {/* RIGHT SIDE (COL-6) */}
          <div className="col-lg-6 contact-right">

            <p className="small-title">{data.right.smallTitle}</p>
            <h2 className="main-title">{data.right.title}</h2>

            <p className="description">
              {data.right.description}
            </p>

            <div className="venue-box">
              <div className="venue-icon">
                <FiSend />
              </div>

              <div className="venue-text">
                <h5>{data.right.venue.title}</h5>
                <p>{data.right.venue.name}</p>
                <p>{data.right.venue.address}</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}