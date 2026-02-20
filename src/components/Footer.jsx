"use client";
import { footerData } from "@/data/footerData";

export default function Footer() {
  return (
    <footer className="main-footer">

      {/* Background Pattern */}
     

      {/* Widgets Section */}
      <div className="widgets-section">
        <div className="container">
          <div className="row">

            {/* Event Info Column */}
            <div className="col-xl-3 col-lg-3 col-md-6 footer-column">
              <div className="footer-widget">
                <h5 className="widget-title">
                  {footerData.eventInfo.title}
                </h5>
                <ul className="user-links">
                  {footerData.eventInfo.details.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Dynamic Columns */}
            {footerData.columns.map((col, i) => (
              <div
                key={i}
                className="col-xl-3 col-lg-3 col-md-6 footer-column"
              >
                <div className="footer-widget">
                  <h6 className="widget-title">{col.title}</h6>
                  <ul className="user-links">
                    {col.links.map((link, index) => (
                      <li key={index}>
                        <a href={link.href}>{link.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container text-center">
          <p className="copyright-text">
            {footerData.bottom.copyright}
          </p>
          <p className="disclaimer">
            {footerData.bottom.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
