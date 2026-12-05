import { useState } from 'react'
import Hero from '../components/welcome/Hero'
import About from '../components/welcome/About'
import Achievements from '../components/welcome/Achievements'
import Memory from '../components/welcome/Memory'
import JoinCta from '../components/welcome/JoinCta'
import Lightbox from '../components/welcome/Lightbox'

export default function Welcome() {
  const [photo, setPhoto] = useState(null)

  return (
    <div className="bg-page text-ink">
      <Hero />
      <About />
      <Achievements />
      <Memory onOpen={setPhoto} />
      <JoinCta />
      {photo && <Lightbox item={photo} onClose={() => setPhoto(null)} />}
    </div>
  )
}
