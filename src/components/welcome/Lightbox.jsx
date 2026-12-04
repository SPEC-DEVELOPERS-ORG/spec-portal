import { useEffect } from 'react'
import Photo from './Photo'

// The photo popup. Closes on Escape, on a click outside, or with the Close button.
export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-2xl bg-page p-4 text-ink">
        <div className="aspect-[4/3] overflow-hidden rounded-xl">
          <Photo src={item.image} alt={item.caption} icon={item.icon} tone={item.tone} />
        </div>
        <p className="mt-4 text-center text-lg font-semibold">{item.caption}</p>
        <button onClick={onClose} className="mt-3 w-full rounded-xl bg-spec py-2.5 font-semibold text-white hover:bg-spec-dark">
          Close
        </button>
      </div>
    </div>
  )
}
