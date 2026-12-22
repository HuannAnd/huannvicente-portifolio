import About from './layouts/About'
import Hero from './layouts/Hero'
import Projects from './layouts/Projects'
import Contact from './layouts/Contact'

import Hamburger from '@/components/Hamburger'
import CursorBallonSlider from '@/components/BallonSlider'

// import LoadingLittleOrganicScene from '@/three/scenes/LoadingLittleOrganicScene'
import Skills from './layouts/Skills'



export default async function Home() {
  return (
    <>
      <Hamburger />
      <CursorBallonSlider />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </>
  );
}