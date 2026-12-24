// Shows a real photo when `src` is set, otherwise a colored placeholder.
// The parent decides the size/aspect ratio.
const TONES = [
  ['#2b84b3', '#12394f'],
  ['#12394f', '#2b84b3'],
  ['#6fb1d3', '#1f6a93'],
  ['#1f6a93', '#0c2433'],
]

export default function Photo({ src, alt, icon = '📷', tone = 0 }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
  }
  const [a, b] = TONES[tone % TONES.length]
  return (
    <div
      role="img"
      aria-label={alt}
      className="flex h-full w-full items-center justify-center text-5xl"
      style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
    >
      <span aria-hidden="true">{icon}</span>
    </div>
  )
}
