"use client";

export default function RegistrationContent({ data }) {
  return (
    <section className="registration-section">
      <div className="registration-container">

        {/* Header */}
        <div className="registration-header">
          <h2 className="registration-title">{data.title}</h2>
          {data.button && (
            <a href={data.button.link} className="registration-btn">
              {data.button.text}
            </a>
          )}
        </div>

        {data.intro.map((para, i) => (
          <p key={i} className="registration-text">{para}</p>
        ))}

        <h4 className="registration-subtitle">{data.individualTitle}</h4>
        <p className="registration-note">{data.individualNote}</p>

        {/* Individual Tables */}
        {data.tables.map((table, index) => (
          <div key={index} className={`registration-table-wrapper ${table.theme}`}>
            <table className="registration-table">
              <thead>
                <tr>
                  <th>{table.heading}</th>
                  {table.columns.map((col, i) => (
                    <th key={i}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, i) => (
                  <tr key={i}>
                    <td className="label-cell">{row.label}</td>
                    {row.prices.map((price, j) => (
                      <td key={j}>{price}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        {/* GROUP SECTION */}
        <h4 className="registration-subtitle">{data.groupTitle}</h4>
        <p className="registration-note">{data.groupSubtitle}</p>

        <div className={`registration-table-wrapper ${data.groupTable.theme}`}>
          <table className="registration-table">
            <thead>
              <tr>
                <th>Group Fees @ ESHRE 2026</th>
                {data.groupTable.columns.map((col, i) => (
                  <th key={i}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.groupTable.rows.map((row, i) => (
                <tr key={i}>
                  <td className="label-cell">{row.label}</td>
                  {row.prices.map((price, j) => (
                    <td key={j}>{price}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* TERMS */}
        <h4 className="registration-subtitle terms-title">{data.termsTitle}</h4>

        <ul className="terms-list">
          {data.terms.map((term, i) => (
            <li key={i}>{term}</li>
          ))}
        </ul>

      </div>
    </section>
  );
}