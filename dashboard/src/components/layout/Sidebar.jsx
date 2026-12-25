import { NavLink } from "react-router-dom";
import { useEffect, useRef } from "react";
import {
  Layers,
  Clock3,
  BookOpen,
  UsersRound,
  CalendarDays,
  MonitorCheck,
  Activity,
  Send,
  UserRound,
  ClipboardList,
  FolderKanban,
  GraduationCap,
  FileText,
  Circle,
  LogOut,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { MENUS } from "../../config/menus";
import { ROLE_LABEL } from "../../config/roles";
import { divisionName } from "../../config/divisions";

const ICONS = {
  // Main navigation
  "My Division": Layers,
  "Division Overview": Layers,
  "Club Overview": Layers,
  "Mentor Overview": Layers,

  // Learning
  Roadmap: Clock3,
  "Learning Roadmap": Clock3,
  Resources: BookOpen,
  "Learning Materials": BookOpen,
  "Training Sessions": GraduationCap,
  "Training Activities": GraduationCap,
  "Mentorship Sessions": CalendarDays,
  "Schedule Session": CalendarDays,
  "Upcoming Sessions": Clock3,
  "Session History": Clock3,

  // People and teams
  Teammates: UsersRound,
  "Manage Members": UsersRound,
  "Assigned Mentees": UsersRound,
  "My Mentees": UsersRound,
  "Mentee Profiles": UserRound,
  "Team Management": UsersRound,
  Applications: ClipboardList,

  // Activities
  Events: CalendarDays,
  "Manage Events": CalendarDays,
  "Manage Activities": Activity,
  Activity: Activity,
  Attendance: MonitorCheck,

  // Projects
  Projects: FolderKanban,
  "Manage Projects": FolderKanban,
  "Assigned Projects": FolderKanban,

  // Other
  Showcase: MonitorCheck,
  Telegram: Send,
  Announcements: Send,
  Profile: UserRound,
  Reports: FileText,
  "Progress Reports": FileText,
  "Mentorship Reports": FileText,
  "Review Submissions": ClipboardList,
  "Pending Reviews": ClipboardList,
  "Reviewed Submissions": ClipboardList,
  "Give Feedback": Send,
  "Create Training": GraduationCap,
  "Training History": GraduationCap,
  "View Projects": FolderKanban,
  "Project Progress": Activity,
  "Project Feedback": Send,
  Responsibilities: ClipboardList,
  "Member Progress": Activity,
};

export default function Sidebar({ open, collapsed, mobile, onClose }) {
  const { user, logout } = useAuth();
  const menu = MENUS[user.role] || [];
  const hidden = collapsed || (mobile && !open);
  const sidebarRef = useRef(null);

  useEffect(() => {
    if (mobile && open) sidebarRef.current?.querySelector("a")?.focus();
  }, [mobile, open]);

  const link = (item) => {
    const Icon = ICONS[item.label] || Circle;

    return (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={mobile ? onClose : undefined}
        className={({ isActive }) => `sb-link${isActive ? " on" : ""}`}
      >
        <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
        <span>{item.label}</span>
      </NavLink>
    );
  };

  return (
    <>
      {mobile && open && (
        <button
          type="button"
          className="sb-overlay"
          aria-label="Close navigation"
          onClick={onClose}
        />
      )}

      <aside
        id="dashboard-sidebar"
        ref={sidebarRef}
        className={`sidebar${open ? " mobile-open" : ""}${collapsed ? " collapsed" : ""}`}
        aria-hidden={hidden}
        inert={hidden}
      >
        {/* Navigation */}
        <nav className="sb-nav" aria-label="Main menu">
          {menu.map((entry) =>
            entry.items ? (
              <div key={entry.group}>
                <h3 className="sb-group">
                  {entry.group}
                </h3>

                <div>
                  {entry.items.map(link)}
                </div>
              </div>
            ) : (
              link(entry)
            )
          )}
        </nav>

        {/* User profile and logout */}
        <div className="sb-foot">
          <div className="sb-who" aria-label="Current user">
            <b>{user.name}</b>
            <span>{ROLE_LABEL[user.role] || user.role}</span>
            {user.division && <span>{divisionName(user.division)} Division</span>}
          </div>
          <button
            type="button"
            aria-label="Log out"
            onClick={logout}
            className="sb-logout"
          >
            <LogOut size={18} strokeWidth={1.8} aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
