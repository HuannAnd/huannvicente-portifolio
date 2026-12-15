import About from './layouts/About'
import Hero from './layouts/Hero'
import Projects from './layouts/Projects'
import Contact from './layouts/Contact'

import Hamburger from '@/components/Hamburger'
<<<<<<< HEAD
import CursorBallonSlider from '@/components/Slider'

import LoadingLittleOrganicScene from '@/three/scenes/LoadingLittleOrganicScene'



export default async function Home() {
  return (
    <>
      <Hamburger />
      <CursorBallonSlider />
=======
import Slider from '@/components/Slider'

import LoadingLittleOrganicScene from '@/three/scenes/LoadingLittleOrganicScene'

import LocomotiveScrollProvider from '@/contexts/LocomotiveScrollProvider'

export default async function Home() {
  return (
    <LocomotiveScrollProvider>
      <Hamburger />
      <Slider />
>>>>>>> d7fafb4016881d3e90ab75fc03c4878f13f9401c
      <Hero />
      <About />
      <Projects />
      <Contact />
<<<<<<< HEAD
    </>
=======
    </LocomotiveScrollProvider>
>>>>>>> d7fafb4016881d3e90ab75fc03c4878f13f9401c
  );
}