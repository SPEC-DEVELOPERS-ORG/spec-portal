const LEVEL = { beginner: 1, novice: 1, intermediate: 2, advanced: 3, expert: 4 };

const listOf = (value) => {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === "string") return value.split(/[,;]+/).map((item) => item.trim()).filter(Boolean);
  return [];
};

const levelOf = (member) => LEVEL[String(member.experienceLevel ?? member.level ?? "").toLowerCase()] ?? 0;
const competencyOf = (member) => {
  const score = Number(member.problemSolvingAbility ?? member.problemSolvingScore);
  if (Number.isFinite(score)) return Math.max(0, Math.min(4, score > 4 ? score / 25 : score));
  return levelOf(member);
};
const profileValues = (member, keys) => [...new Set(keys.flatMap((key) => listOf(member[key])))];

export const skillsOf = (members) => [...new Set(members.flatMap((member) => listOf(member.skills)))];

function sharedCount(team, values) {
  const present = new Set(team.members.flatMap((member) => values(member).map((value) => value.toLowerCase())));
  return values(team.candidate ?? {}).filter((value) => present.has(value.toLowerCase())).length;
}

function hasLevel(team, member) {
  const level = levelOf(member);
  return level > 0 && team.members.some((other) => levelOf(other) === level);
}

function assignmentScore(team, member, mode, requiredSkills, requiredResponsibilities, targetCompetency) {
  const memberSkills = listOf(member.skills);
  const absentRequired = requiredSkills.filter((skill) =>
    !team.skills.some((existing) => existing.toLowerCase() === skill.toLowerCase()) &&
    memberSkills.some((current) => current.toLowerCase() === skill.toLowerCase())
  ).length;
  const newSkills = memberSkills.filter((skill) => !team.skills.some((existing) => existing.toLowerCase() === skill.toLowerCase())).length;
  const sharedInterests = sharedCount({ ...team, candidate: member }, (person) => profileValues(person, ["interests", "technicalInterests", "topics"]));
  const sharedLearningNeeds = sharedCount({ ...team, candidate: member }, (person) => profileValues(person, ["learningNeeds", "goals", "learningGoals"]));
  const preferredRoles = profileValues(member, ["preferredResponsibilities", "preferredRoles", "roles"]);
  const representedRoles = new Set(team.members.flatMap((person) => profileValues(person, ["preferredResponsibilities", "preferredRoles", "roles"]).map((role) => role.toLowerCase())));
  const newPreferredRoles = preferredRoles.filter((role) => !representedRoles.has(role.toLowerCase())).length;
  const requiredRoleCoverage = requiredResponsibilities.filter((role) =>
    !representedRoles.has(role.toLowerCase()) && preferredRoles.some((item) => item.toLowerCase() === role.toLowerCase())
  ).length;
  const levelBalance = hasLevel(team, member) ? -2 : 3;
  const teamCompetency = team.members.reduce((total, person) => total + competencyOf(person), 0);
  const currentAverage = team.members.length ? teamCompetency / team.members.length : targetCompetency;
  const nextAverage = (teamCompetency + competencyOf(member)) / (team.members.length + 1);
  const experienceBalance = (Math.abs(currentAverage - targetCompetency) - Math.abs(nextAverage - targetCompetency)) * 10;

  if (mode === "development") {
    return absentRequired * 24 + requiredRoleCoverage * 18 + newSkills * 8 + newPreferredRoles * 5 + sharedInterests * 2 + levelBalance - team.members.length * 12;
  }

  if (mode === "competitive") {
    return experienceBalance + sharedLearningNeeds * 3 + sharedInterests * 2 - team.members.length * 12;
  }

  return sharedInterests * 4 + sharedLearningNeeds * 3 + experienceBalance + levelBalance + -team.members.length * 12;
}

// Suggestions balance the requested number of groups. A Division Head chooses that count;
// the matcher does not impose a hidden team-size policy.
export function suggestTeams(members, teamCount, requiredSkills = [], mode = "development", requiredResponsibilities = []) {
  if (!members.length) return [];

  const count = Math.min(members.length, Math.max(1, Number(teamCount) || 1));
  const targetCompetency = members.reduce((total, member) => total + competencyOf(member), 0) / members.length;
  const teams = Array.from({ length: count }, (_, index) => ({
    name: `Team ${index + 1}`,
    members: [],
    skills: [],
  }));

  const scarcity = new Map(requiredSkills.map((skill) => [
    skill.toLowerCase(), members.filter((member) => listOf(member.skills).some((item) => item.toLowerCase() === skill.toLowerCase())).length,
  ]));
  const ordered = [...members].sort((a, b) => {
    if (mode === "development") {
      const rareA = Math.min(...listOf(a.skills).map((skill) => scarcity.get(skill.toLowerCase()) ?? Infinity), Infinity);
      const rareB = Math.min(...listOf(b.skills).map((skill) => scarcity.get(skill.toLowerCase()) ?? Infinity), Infinity);
      return rareA - rareB || listOf(b.skills).length - listOf(a.skills).length || levelOf(b) - levelOf(a);
    }
    return levelOf(b) - levelOf(a) || listOf(b.skills).length - listOf(a.skills).length;
  });

  ordered.forEach((member) => {
    const candidates = [...teams].sort((a, b) => assignmentScore(b, member, mode, requiredSkills, requiredResponsibilities, targetCompetency) - assignmentScore(a, member, mode, requiredSkills, requiredResponsibilities, targetCompetency));
    const team = candidates[0];
    team.members.push(member);
    team.skills = skillsOf(team.members);
  });

  return teams;
}

export function describeMatch(team, mode, requiredSkills = [], requiredResponsibilities = []) {
  const levels = team.members.reduce((result, member) => {
    const label = String(member.experienceLevel ?? member.level ?? "Not recorded");
    result[label] = (result[label] ?? 0) + 1;
    return result;
  }, {});
  const experience = Object.entries(levels).map(([level, count]) => `${count} ${level}`).join(", ") || "not recorded";
  const interests = [...new Set(team.members.flatMap((member) => profileValues(member, ["interests", "technicalInterests", "topics"])))];
  const learningNeeds = [...new Set(team.members.flatMap((member) => profileValues(member, ["learningNeeds", "goals", "learningGoals"])))];
  const preferences = [...new Set(team.members.flatMap((member) => profileValues(member, ["preferredResponsibilities", "preferredRoles", "roles"])))];
  const abilityScores = team.members
    .map((member) => member.problemSolvingAbility ?? member.problemSolvingScore)
    .filter((score) => score !== undefined && score !== null && String(score).trim() !== "");

  const explanation = mode === "development"
    ? `Balanced around complementary skills and preferred responsibilities. Experience mix: ${experience}.`
    : mode === "competitive"
      ? `Balanced by recorded experience, learning needs, and shared problem-solving interests. Experience mix: ${experience}.`
      : `Grouped around recorded learning interests and goals with an experience mix of ${experience}.`;

  const concerns = [];
  const missing = requiredSkills.filter((skill) => !team.skills.some((item) => item.toLowerCase() === skill.toLowerCase()));
  const representedRoles = new Set(team.members.flatMap((member) => profileValues(member, ["preferredResponsibilities", "preferredRoles", "roles"]).map((role) => role.toLowerCase())));
  const missingRoles = requiredResponsibilities.filter((role) => !representedRoles.has(role.toLowerCase()));
  if (missing.length) concerns.push(`Missing selected skills: ${missing.join(", ")}`);
  if (missingRoles.length) concerns.push(`No recorded preference for: ${missingRoles.join(", ")}`);
  if (team.members.length > 1 && Object.keys(levels).length === 1) concerns.push("All members have the same recorded experience level.");
  if (team.members.some((member) => !member.level && !member.experienceLevel)) concerns.push("Some experience information is unavailable.");

  return {
    explanation,
    experience,
    interests,
    learningNeeds,
    preferences,
    abilityScores,
    missingRoles,
    concerns,
  };
}

export const missingSkills = (team, requiredSkills) =>
  requiredSkills.filter((skill) => !team.skills.some((item) => item.toLowerCase() === skill.toLowerCase()));
