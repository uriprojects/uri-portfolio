export interface Profile {
  name: string;
  initials: string;
  affiliation: string;
  taglineQuote: string;
  taglineAttribution: string;
  email: string;
  linkedin: string;
}

export const profile: Profile = {
  name: "Uri Schwartz",
  initials: "US",
  affiliation: "Columbia Business School",
  taglineQuote: '"This is me trying."',
  taglineAttribution: "— Taylor Swift",
  email: "uri@email.com",
  linkedin: "https://www.linkedin.com/in/uri-schwartz",
};
