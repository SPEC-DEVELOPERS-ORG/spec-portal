import { useState } from 'react'

function getInitials(name = '') {
  const words = String(name)
    .trim()
    .split(/\s+/)
    .map((word) => word.replace(/[^\p{L}]/gu, ''))
    .filter(Boolean)
  if (words.length === 0) return 'SP'
  if (words.length === 1) return words[0][0].toUpperCase()
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
}

const SIZES = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-11 w-11 text-sm',
  lg: 'h-14 w-14 text-base',
  xl: 'h-20 w-20 text-xl',
}

export default function Avatar({ name, src = null, size = 'sm', className = '' }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const sizeClass = SIZES[size] || SIZES.sm

  if (src && failedSrc !== src) {
    return (
      <img
        src={src}
        alt={name || 'Member avatar'}
        onError={() => setFailedSrc(src)}
        className={`inline-block flex-none rounded-full object-cover ring-2 ring-spec/20 ${sizeClass} ${className}`}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex flex-none items-center justify-center rounded-full bg-spec font-semibold text-white ring-2 ring-spec/20 ${sizeClass} ${className}`}
    >
      {getInitials(name)}
    </span>
  )
}
