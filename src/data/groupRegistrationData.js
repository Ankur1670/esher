export const groupRegistrationData = {
  heroLabel:
    "WELCOME TO 42ND ANNUAL MEETING OF EUROPEAN SOCIETY OF HUMAN REPRODUCTION AND EMBRYOLOGY",

  title: "Group Registration",
description: [
  {
    text: "Please note that the below rates are for participants from the Lower Middle, Upper Middle, and High-Income economies countries, as per the ",
    link: {
      label: "world bank classification",
      url: "https://datahelpdesk.worldbank.org/knowledgebase/articles/906519-world-bank-country-and-lending-groups"
    }
  }
]
,
  table: {
    columns: [
      "Early rate until 12 May",
      "Standard rate as of 13 May",
      "Late rate as of 11 June"
    ],
    rows: [
      {
        label: "Main programme",
        prices: ["1130.20 Euro", "1255.44 Euro", "1380.31 Euro"]
      },
      {
        label: "Precongress courses",
        prices: ["505.75 Euro", "630.75 Euro", "755.60 Euro"]
      }
    ]
  },

  form: {
    title: "ESHRE 2026 Group Registration Form",
    subtitle: "Please complete the form to register your group",

    fields: [
      { label: "Group Name", type: "text", name: "groupName" },
      { label: "Group Manager/Group Leader Full Name", type: "text", name: "leaderName" },
      { label: "Country Code", type: "select", name: "countryCode" },
      { label: "Phone Number", type: "text", name: "phone" },
      { label: "Email Address", type: "email", name: "email", full: true },
      { label: "Address", type: "text", name: "address", full: true },
      { label: "Country", type: "select", name: "country" },
      { label: "Number of Participants", type: "number", name: "participants" },
      { label: "Attendance Type", type: "select", name: "attendance" }
    ]
  }
};