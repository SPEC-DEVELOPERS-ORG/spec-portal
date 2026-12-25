export const PROJECT_STATUS = [
  { id: "open", name: "Looking for team" },
  { id: "going", name: "In progress" },
  { id: "done", name: "Finished" },
];

export const statusName = (id) => PROJECT_STATUS.find((s) => s.id === id)?.name ?? id;
