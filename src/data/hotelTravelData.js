export const hotelTravelData = {
  form: {
    title: "Housing Quote Request",

    fields: [
      { label: "First Name", type: "text", name: "firstName" },
      { label: "Last Name", type: "text", name: "lastName" },
      { label: "Email", type: "email", name: "email", full: true },

      { label: "Country Code", type: "select", name: "countryCode" },
      { label: "Phone Number", type: "text", name: "phone" },

      { label: "Company", type: "text", name: "company" },
      { label: "No. of Rooms", type: "number", name: "rooms" },

      { label: "Check in", type: "date", name: "checkin" },
      { label: "Check Out", type: "date", name: "checkout" },

      { label: "Hotel Category", type: "select", name: "category" },
      { label: "Budget in EUR", type: "number", name: "budget" },

      {
        label: "Have you registered for the meeting?",
        type: "select",
        name: "registered",
        full: true
      }
    ]
  }
};