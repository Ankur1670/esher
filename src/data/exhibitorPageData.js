export const exhibitorPageData = {
  heroLabel: "WHY EXHIBIT AT ESHRE 2026?",
  title: "Exhibit during 5-8 July 2026 at ESHRE 2026",

  description: [
    "Exhibitors can reserve their booth for the ESHRE 2026 Congress. It offers an opportunity for the exhibitors to showcase their industry products.",
    "This meeting will provide a platform for professionals where they can share knowledge and exchange scientific ideas.",
    "The floor plan is given below:"
  ],

  image: "/images/exhibition.jpeg", // change to your actual image path

  form: {
    title: "ESHRE 2026 Exhibitor Registration",

    fields: [
      { label: "First Name", type: "text" },
      { label: "Last Name", type: "text" },
      { label: "Email", type: "email", full: true },

      { label: "Country Code", type: "select" },
      { label: "Phone Number", type: "text" },

      { label: "Company", type: "text" },
      { label: "Country", type: "select" },

      { label: "Message", type: "textarea", full: true }
    ]
  }
};