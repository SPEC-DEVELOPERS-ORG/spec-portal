const COLORS = [
  "#2582b0",
  "#1f7a8c",
  "#5a67d8",
  "#c2761a",
  "#2e8b57",
  "#8a5fb3"
];

export default function Avatar({ name = "", size = 40 }) {
  const sum = [...name].reduce((n, c) => n + c.charCodeAt(0), 0);

  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .slice(0, 2)
    .join("");

  return (
    <span
      className="avatar"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        backgroundColor: COLORS[sum % COLORS.length],
        fontSize: `${size * 0.35}px`
      }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
