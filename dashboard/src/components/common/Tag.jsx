import "./common.css";

export default function Tag({ children, outline }) {
  return <span className={`tag ${outline ? "outline" : ""}`}>{children}</span>;
}
