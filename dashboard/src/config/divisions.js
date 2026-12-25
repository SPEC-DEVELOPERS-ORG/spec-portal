export const DIVISIONS = [
  { id: "dev", name: "Development" },
  { id: "cp", name: "Competitive Programming" },
  { id: "cb", name: "Capacity Building" },
];

export const divisionName = (id) => DIVISIONS.find((d) => d.id === id)?.name ?? id;

// Division-specific objectives used by the human-reviewed team suggestion matcher.
export const MATCHERS = {
  dev: { mode: "development", title: "Development team matcher", noun: "team" },
  cp: { mode: "competitive", title: "Competitive programming matcher", noun: "problem-solving group" },
  cb: { mode: "learning", title: "Capacity building matcher", noun: "learning group" },
};
