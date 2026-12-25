import { NavLink } from "react-router-dom";
import "./tabs.css";

// Links between the pages of one menu group: <SectionTabs tabs={[{ label, to }]} />
export default function SectionTabs({ tabs }) {
  return (
    <div className="section-tabs">
      {tabs.map((t) => (
        <NavLink key={t.to} to={t.to} end className={({ isActive }) => "section-tab" + (isActive ? " on" : "")}>{t.label}</NavLink>
      ))}
    </div>
  );
}
