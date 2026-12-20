export const ROLES = {
  EXECUTIVE: "executive",
  LEAD: "division_lead",
  MENTOR: "mentor",
};

// Roles allowed into the dashboard. Members use the member portal.
export const STAFF_ROLES = Object.values(ROLES);

export const ROLE_LABEL = {
  executive: "Executive",
  division_lead: "Division Lead",
  mentor: "Mentor",
};

// First page each role sees after login
export const ROLE_HOME = {
  executive: "/executive/overview",
  division_lead: "/lead/overview",
  mentor: "/mentor/mentees",
};
