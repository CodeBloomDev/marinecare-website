const location = {
  street: "Faruk Chamber (7th Fl), 1403 Sk. Mujib Road",
  city: "Chattogram",
  postcode: "4100",
};
export const office = {
  ...location,
  name: "Marinecare Consultants Bangladesh Limited",
  short: "Marinecare",
  url: "https://marinecare-bd.com",
  address: `${location.street}, ${location.city} ${location.postcode}, Bangladesh.`,
  phones: ["+880 1922 666111", "+880 1714 136110"],
  landlines: ["+880 23333 11984", "+880 23333 16992"],
  emails: ["mail@marinecare-bd.com", "mail.marinecare@gmail.com"],
  ports: ["Chattogram", "Matarbari", "Mongla", "Payra"],
  registration: {
    value: "CH-6440(146) of 2007",
    issuer: "RJSC, Chattogram",
  },
  // FY 2025-26 on file, FY 2026-27 renewal pending.
  licence: {
    value: "TRAD/CHTG/022415/2018",
    issuer: "Chattogram City Corporation e-Trade License",
  },
  founded: "2007",
};
export const phoneUrl = (n: string) => "tel:" + n.replaceAll(" ", "");
export const mailUrl = (address: string) => "mailto:" + address;
export const chatUrl = (n: string) => "https://wa.me/" + n.replace(/\D/g, "");
