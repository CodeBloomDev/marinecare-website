export const office = {
  name: "MARINECARE Consultants Bangladesh Limited",
  short: "Marinecare",
  url: "https://marinecare-bd.com",
  address:
    "Faruk Chamber (7th Fl), 1403 Sk. Mujib Road, Chattogram 4100, Bangladesh.",
  phones: ["+880 1922 666111", "+880 1714 136110"],
  emails: ["mail@marinecare-bd.com", "mail.marinecare@gmail.com"],
  ports: ["Chattogram", "Matarbari", "Mongla", "Payra"],
  memberships: ["IIMS", "Nautical Institute", "MSAB", "TMN Survey Group"],
  pending: ["LISCR", "St Kitts & Nevis", "IRS", "RSO"],
  firms: [
    ["Battermann & Tillery", "Germany"],
    ["JLB Expertises", "France"],
    ["W K Webster", "London & Singapore"],
    ["Aeghiscorp Maritime Ventures", "India & Singapore"],
    ["KORHI Average Adjusters & Surveyors", "South Korea"],
    ["Offing Group", "India"],
  ],
  registration: "[COMPANY REG. NO.]",
  licence: "[TRADE LICENCE NO.]",
  founded: "[FOUNDING YEAR]",
};
export const phoneUrl = (n: string) => "tel:" + n.replaceAll(" ", "");
export const chatUrl = (n: string) => "https://wa.me/" + n.replace(/\D/g, "");
