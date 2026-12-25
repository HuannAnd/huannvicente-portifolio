"use client";

export default function About() {
  // const windowViewport = useWindowViewport()

  return (
    <section
      id="about"
      data-name="About"
      className="w-auto py-[50vmin] max-w-[100vw] @desktop:px-@container relative items-start px-@container mx-auto h-auto bg-transparent text-darkPrimary"
    >
      <div className="w-fit mx-auto bg-transparent">
        <h5 className='uppercase w-max mb-2 text-@white-100'>Sobre mim</h5>
        <p>
          Foco total em contruir soluções que vão além do <br /> desenvolvimento
        </p>
      </div>
    </section>
  )
}