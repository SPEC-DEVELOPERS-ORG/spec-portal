import { api, mockReply, USE_MOCK } from "./api";
import { clubOverview } from "./mock/overview";

// Expected backend reply: GET /overview/club -> same shape as mock/overview.js
export function getClubOverview() {
  return USE_MOCK ? mockReply(clubOverview) : api("/overview/club");
}
