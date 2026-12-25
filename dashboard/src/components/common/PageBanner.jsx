export default function PageBanner({ title, subtitle, chips = [] }) {
  return (
    <div className="banner">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
      {chips.length > 0 && (
        <div className="banner-chips">
          {chips.map((c) => <span key={c}>{c}</span>)}
        </div>
      )}
    </div>
  );
}
