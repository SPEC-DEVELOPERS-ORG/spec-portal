import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/welcome/Hero'
import About from '../components/welcome/About'
import Achievements from '../components/welcome/Achievements'
import Memory from '../components/welcome/Memory'
import Divisions from '../components/welcome/Divisions'
import JoinCta from '../components/welcome/JoinCta'
import Lightbox from '../components/welcome/Lightbox'

export default function Welcome() {
  const [photo, setPhoto] = useState(null)
  const { hash } = useLocation()

  // when we arrive with /#divisions, scroll to that section
  useEffect(() => {
    if (!hash) return
    const el = document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView()
  }, [hash])

  return (
    <div className="bg-page text-ink">
      <Hero />
      <About />
      <Achievements />
      <Memory onOpen={setPhoto} />
      <Divisions />
      <JoinCta />
      {photo && <Lightbox item={photo} onClose={() => setPhoto(null)} />}
    </div>
  )
}