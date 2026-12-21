// The SPEC logo as an SVG. Takes the color of the surrounding text (currentColor).
const PATHS = [
  'M30 4H5V19H30V34H5',
  'M46 34V4H71V19H46',
  'M113 4H88V34H113M88 19H108',
  'M155 4H130V34H155',
]

export default function Logo({ width = 120, animate = false, className = '' }) {
  return (
    <svg
      viewBox="-4 -4 168 46"
      width={width}
      style={{ height: 'auto', maxWidth: '100%' }}
      className={className}
      role="img"
      aria-label="SPEC"
    >
      <g fill="none" stroke="currentColor" strokeWidth="7">
        {PATHS.map((d, i) =>
          animate ? (
            <path key={i} d={d} pathLength="1" className="logo-draw" style={{ animationDelay: `${i * 0.3}s` }} />
          ) : (
            <path key={i} d={d} />
          )
        )}
      </g>
    </svg>
  )
}
