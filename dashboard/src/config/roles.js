export const ROLES = {
  EXECUTIVE: "executive",
  HEAD: "division_head",
  MENTOR: "mentor",
};

// Roles allowed into the dashboard. Members use the member portal.
export const STAFF_ROLES = Object.values(ROLES);

export const ROLE_LABEL = {
  executive: "Executive",
  division_head: "Division Head",
  mentor: "Mentor",
};

// First page each role sees after login
export const ROLE_HOME = {
  executive: "/executive/overview",
  division_head: "/head/overview",
  mentor: "/mentor/overview",
};
