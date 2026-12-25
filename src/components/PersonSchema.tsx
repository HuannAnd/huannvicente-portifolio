import Script from "next/script"

export default function PersonSchema() {
  const domainUrl = "https://huanvicente-portifolio.vercel.app"
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${domainUrl}/#person`,
    name: "Huann Vicente Vasconcelos Silva",
    alternateName: [
      "Huann Vicente",
      "Huann Vasconcelos",
    ],
    url: domainUrl,
    image: `${domainUrl}/images/profile.jpg`,
    jobTitle: "Creative Developer & Designer",
    description:
      "Desenvolvedor criativo e designer, graduando no IMPA Tech, com interesse em tecnologia, matemática e experiências digitais.",
    affiliation: {
      "@type": "EducationalOrganization",
      name: "IMPA Tech",
      url: "https://impatech.edu.br",
    },
    knowsAbout: [
      "Front-end Development",
      "Web Design",
      "Creative Development",
      "React",
      "Next.js",
      "TypeScript",
      "Three.js",
      "GSAP",
      "Mathematics",
      "Computer Science",
      "Python",
      "Fullstack Development"
    ],
    sameAs: [
      "https://github.com/HuannAnd",
      "https://www.linkedin.com/in/huann-vicente-5092a9261/",
      "http://lattes.cnpq.br/8622221221348937",
    ],
  }

  return (
    <Script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  )
}