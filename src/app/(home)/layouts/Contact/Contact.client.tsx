'use client';

import LettersSlideInOnView from "@/components/LettersSlideInOnView";

import Input from "@/components/Input";

interface Props extends React.PropsWithChildren { }

export default function ClientContact({ children }: Props) {
  return (
    <section
      id="contact"
      data-name="Contact"
      className="max-w-[100vw] @mobileAndTablet:min-h-screen mx-auto pt-@section mb-[calc(9vw_*_1.3)] pl-@container"
    >
      <LettersSlideInOnView trigger="#contact">
        <h2 className="text-@white-100">
          Entre em contato comigo, <br />
          E buscamos a melhor solução.
        </h2>
      </LettersSlideInOnView>

      <div className="grid grid-cols-[2fr_3fr] @mobileAndTablet:grid-cols-1 gap-[2vw] pt-[5vw]">
        <form className="flex flex-col gap-[1vw] w-full">
          <Input.Root>
            <Input.Label>Nome</Input.Label>
            <Input.Wrapper>
              <Input.Field
                name="name"
                autoComplete="name"
                required
              />
              <Input.Icon>
                <svg height="1.75rem" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.13793 18.5511C-0.943353 13.5585 2.72367 14.5868 2.84755 11.5144C2.84755 10.1517 -0.646025 9.18537 1.88124 5.70418C3.02208 3.89172 3.67148 3.15717 6.51457 2.37165L7.6791 1.18235C7.84015 0.959358 10.9249 0.521625 11.5939 0.500978C13.6008 0.439035 17.8863 3.33796 17.8377 4.34144C17.7634 5.87762 22.0251 4.97326 23.0038 9.35881C23.4536 11.1289 23.285 11.8382 22.4091 12.7161C22.7927 13.4198 22.7225 13.8965 22.5082 14.7726C22.8179 16.061 22.392 17.1842 21.6286 18.4273C20.0472 20.6325 18.8375 21.123 15.137 18.8732L14.2203 19.7033C13.5389 21.1775 14.6415 25.1419 10.3798 24.4109C7.93732 23.992 6.93649 23.5293 7.18355 19.9758L6.30396 19.3564C3.24398 20.4094 2.0551 20.8565 1.13793 18.5511Z" stroke="#0360FF" />
                </svg>
              </Input.Icon>
            </Input.Wrapper>
          </Input.Root>
          <Input.Root>
            <Input.Label>Seu melhor e-mail</Input.Label>
            <Input.Wrapper>
              <Input.Field
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </Input.Wrapper>
          </Input.Root>
          <div className="grid grid-cols-2 gap-[1vw]">
            <Input.Root>
              <Input.Label>Celular</Input.Label>
              <Input.Wrapper>
                <Input.Field
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                />
              </Input.Wrapper>
            </Input.Root>
            <Input.Root>
              <Input.Label>Socials</Input.Label>
              <Input.Wrapper>
                <Input.Field name="socials" />
              </Input.Wrapper>
            </Input.Root>
          </div>

          <Input.Root>
            <Input.Label>Mensagem</Input.Label>

            <Input.Wrapper>
              <Input.Textarea
                name="message"
                required
              />
            </Input.Wrapper>
          </Input.Root>

          <button type="submit">
            Enviar
          </button>

        </form>
        <article className="relative flex flex-col gap-[10vmin] w-full h-auto">
          <div className="flex items-center gap-0 w-[31vw] self-end">
            <h5>Socials</h5>
            <h5 className="aspect-square h-[100cmin]">2</h5>
          </div>
          <div className="flex flex-col w-full [&>*:nth-child(odd)]:self-end [&>*:nth-child(even)]:self-start [&>*:not(:first-child)]:-mt-[4vw]">
            {children}
          </div>
        </article>
      </div>
    </section>
  )
}