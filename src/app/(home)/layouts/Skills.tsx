"use client"

import { useRef } from "react"

import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  type MotionValue,
} from "framer-motion"
import LettersSlideInOnView from "@/components/LettersSlideInOnView"

const skills = [
  { name: "Notion", icon: "notion" },
  { name: "Illustrator", icon: "illustrator" },
  { name: "Trello", icon: "trello" },
  { name: "Figma", icon: "figma" },
  { name: "QGIS", icon: "qgis" },
  { name: "Framer", icon: "framer" },
  { name: "OpenAI", icon: "chatgpt" },
  { name: "React", icon: "react-js" },
  { name: "Photoshop", icon: "photoshop" },
  { name: "Spring", icon: "spring-boot" },
  { name: "Canva", icon: "canva" },
  { name: "Next.js", icon: "next-js" },
  { name: "Tailwind CSS", icon: "tailwind-css" },
  { name: "Blender", icon: "blender" },
  { name: "Python", icon: "python" },
  { name: "GitHub", icon: "github" },
  { name: "Google Meet", icon: "google-meet" },
  { name: "Inkscape", icon: "inkscape" },
  { name: "Claude", icon: "claude" },
  { name: "After Effects", icon: "after-effects" },
  { name: "VS Code", icon: "vscode" },
  { name: "Vercel", icon: "vercel" },
  { name: "C#", icon: "csharp" },
]

interface SkillItemProps {
  name: string
  icon: string
  mouseX: MotionValue<number>
}

function SkillItem({
  name,
  icon,
  mouseX,
}: SkillItemProps) {
  const ref = useRef<HTMLLIElement>(null)

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect()

    if (!bounds) return Infinity

    return value - bounds.x - bounds.width / 2
  })

  const size = useTransform(
    distance,
    [-140, 0, 140],
    [3.125, 5, 3.125]
  )

  const spring = useSpring(size, {
    mass: 0.15,
    stiffness: 180,
    damping: 18,
  })

  const dimension = useTransform(
    spring,
    value => `${value}vw`
  )

  return (
    <motion.li
      ref={ref}
      title={name}
      style={{
        width: dimension,
        height: dimension,
      }}
      className="
        relative flex shrink-0 items-center justify-center
        border border-white/25 rounded-[0.2083vw]
        bg-[#0a0a0a]
        hover:border-white/80
        transition-colors duration-300
        @mobileAndTablet:min-w-[36px]
        @mobileAndTablet:min-h-[36px]
      "
    >
      <img
        src={`/skills/${icon}.png`}
        alt={name}
        draggable={false}
        className="w-[50%] aspect-square object-contain"
      />
    </motion.li>
  )
}

export default function Skills() {
  const mouseX = useMotionValue(Infinity)

  return (
    <section
      id="skills"
      data-name="Ferramentas"
      className="
        relative w-full
        px-@container py-[50vmin]
        @mobileAndTablet:px-@container
        bg-darkPrimary
      "
    >
      <div className="flex flex-col items-start gap-[0.625vw]">
        <h5>Ferramentas</h5>

        <LettersSlideInOnView trigger="#skills">
          <h2 className="max-w-[75vw] @mobileAndTablet:max-w-full text-@white-100">
            Curiosidade e Desafio são os princípios
            que me estimulam a aprender e desenvolver
            novas formas de visualizar
          </h2>
        </LettersSlideInOnView>
      </div>

      <ul
        onPointerMove={event => {
          if (event.pointerType === "mouse") {
            mouseX.set(event.clientX)
          }
        }}
        onPointerLeave={() => mouseX.set(Infinity)}
        className="
          relative flex items-center justify-center
          mt-[4.1667vw]
          h-[5vw] w-full
          gap-[0.0521vw]
          @mobileAndTablet:flex-wrap
          @mobileAndTablet:h-auto
          @mobileAndTablet:gap-1
        "
      >
        {skills.map(skill => (
          <SkillItem
            key={skill.icon}
            name={skill.name}
            icon={skill.icon}
            mouseX={mouseX}
          />
        ))}
      </ul>
    </section>
  )
}