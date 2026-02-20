"use client";
import { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
export default function GroupRegistrationContent({ data }) {
    const recaptchaRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        const token = recaptchaRef.current.getValue();

        if (!token) {
            alert("Please verify reCAPTCHA");
            return;
        }

        console.log("Captcha Token:", token);

        // later: send token to backend
    };
    return (
        <section className="group-registration-section">
            <div className="group-registration-container">

                {/* LEFT FORM */}
                <div className="group-form-card">

                    <div className="form-header">
                        <h5>{data.form.title}</h5>
                        <p>{data.form.subtitle}</p>
                    </div>

                    <form className="group-form">
                        {data.form.fields.map((field, i) => (
                            <div
                                key={i}
                                className={`form-group ${field.full ? "full" : ""}`}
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

                        <div className="captcha-wrapper">
                            <ReCAPTCHA
                                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                                ref={recaptchaRef}
                            />
                        </div>

                        <button type="submit" className="submit-btn">
                            SUBMIT
                        </button>
                    </form>
                </div>

                {/* RIGHT CONTENT */}
                <div className="group-content">

                    <span className="hero-label">{data.heroLabel}</span>
                    <h2>{data.title}</h2>

                    {data.description.map((item, i) => (
                        <p key={i}>
                            {item.text}
                            {item.link && (
                                <a
                                    href={item.link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="highlight-link"
                                >
                                    {item.link.label}
                                </a>
                            )}
                        </p>
                    ))}
                    <div className="group-table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Group Fees @ ESHRE 2026</th>
                                    {data.table.columns.map((col, i) => (
                                        <th key={i}>{col}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {data.table.rows.map((row, i) => (
                                    <tr key={i}>
                                        <td>{row.label}</td>
                                        {row.prices.map((price, j) => (
                                            <td key={j}>{price}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="group-note mt-3">
                        Organizations, including companies and institutions, can provide support to individuals and groups by purchasing a certain number of registration codes. These codes can be given out to the chosen individuals who can then use them to register for the annual meeting          </p>

                </div>
            </div>
        </section>
    );
}