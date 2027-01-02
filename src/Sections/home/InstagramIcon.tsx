import { FaInstagram } from 'react-icons/fa6'

/** The Instagram mark in its gradient. */
export default function InstagramIcon({ size }: { size: number }) {
  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <radialGradient id="instagram" gradientUnits="objectBoundingBox" cx="0.27" cy="1.05" r="1.15">
          <stop offset="0" stopColor="#ffdd55" />
          <stop offset="0.12" stopColor="#ffdd55" />
          <stop offset="0.45" stopColor="#ff543e" />
          <stop offset="0.68" stopColor="#d93fb5" />
          <stop offset="1" stopColor="#7a4dff" />
        </radialGradient>
      </svg>
      <FaInstagram size={size} style={{ fill: 'url(#instagram)' }} aria-hidden="true" />
    </>
  )
}
