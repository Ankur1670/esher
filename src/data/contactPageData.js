export const contactPageData = {
  left: {
    smallTitle: "SEND US EMAIL",
    title: "Feel free to write",

    fields: [
      { placeholder: "first name", type: "text" },
      { placeholder: "last name", type: "text" },
      { placeholder: "email", type: "email" },
      { placeholder: "phone", type: "text" },
      { placeholder: "country of residence", type: "text" },
      { placeholder: "select", type: "select" },
      { placeholder: "Select", type: "select", full: true },
      { placeholder: "message", type: "textarea", full: true }
    ],

    submitText: "Submit"
  },

  right: {
    smallTitle: "NEED ANY HELP?",
    title: "Get in touch with us",

    description:
      "For any inquiries or assistance regarding the ESHRE 2026 Annual Meeting, please fill out the Contact Us form and one of the congress managers will get in touch with you.",

    venue: {
      title: "Meeting Venue",
      name: "ExCeL London",
      address:
        "Royal Victoria Dock, 1 Western Gateway, Royal Docks, London E16 1XL,"
    }
  }
};