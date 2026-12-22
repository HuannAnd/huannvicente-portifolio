import { validateContact } from "@/app/(home)/layouts/Contact/validation"
import { formatBrazilianPhone } from "@/app/(home)/layouts/Contact/phone"

const MAX_BODY_BYTES = 65536

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  })
}

// Lê no máximo o tamanho permitido, inclusive em requisições sem Content-Length.
async function readForm(request: Request): Promise<URLSearchParams | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES || !request.body) return null

  const reader = request.body.getReader()
  const decoder = new TextDecoder()
  let size = 0
  let body = ""

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > MAX_BODY_BYTES) {
        await reader.cancel()
        return null
      }
      body += decoder.decode(value, { stream: true })
    }
    body += decoder.decode()
    return new URLSearchParams(body)
  } finally {
    reader.releaseLock()
  }
}

export async function POST(request: Request) {
  // Bloqueia submissões via navegadores de sites externos.
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return json({ ok: false, message: "Solicitação não permitida." }, 403)
  }

  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return json({ ok: false, message: "Formato de envio inválido." }, 415)
  }

  let data: URLSearchParams | null
  try {
    data = await readForm(request)
  } catch {
    return json({ ok: false, message: "Não foi possível ler o formulário." }, 400)
  }

  if (!data) return json({ ok: false, message: "Formulário muito grande ou inválido." }, 413)

  // Honeypot: não envia mensagens quando um bot preenche este campo oculto.
  if (data.get("website")) {
    return json({ ok: false, message: "Solicitação inválida." }, 400)
  }

  const errors = validateContact(data as unknown as FormData)
  if (Object.keys(errors).length) {
    return json({ ok: false, errors, message: "Confira os campos do formulário." }, 422)
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  const to = process.env.CONTACT_TO_EMAIL?.trim()
  const from = process.env.CONTACT_FROM_EMAIL?.trim()

  if (!apiKey || !to || !from) {
    console.error("[contact] Serviço de e-mail não configurado.")
    return json({ ok: false, message: "O envio está indisponível no momento. Tente novamente mais tarde." }, 503)
  }

  const name = data.get("name")!.trim()
  const surname = data.get("surname")!.trim()
  const email = data.get("email")!.trim()
  const phone = formatBrazilianPhone(data.get("phone") ?? "")
  const message = data.get("message")!.trim()

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)

  try {
    // A chave e os endereços de envio permanecem exclusivos do servidor.
    // O conteúdo é texto puro; o remetente do visitante fica em Reply-To.
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
      signal: controller.signal,
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "Novo contato pelo portfólio",
        template: {
          id: process.env.RESEND_EMAIL_TEMPLATE,
          variables: {
            FIRST_NAME: name,
            LAST_NAME: surname,
            EMAIL: email,
            PHONE: phone || "Não informado",
            MESSAGE: message,
          }
        }
      }),
    })
    

    if (!response.ok) {
      console.error("[contact] Resend retornou status:", response.status)
      return json({ ok: false, message: "Não foi possível enviar sua mensagem. Tente novamente." }, 502)
    }

    const receipt = await response.json()
    if (typeof receipt?.id !== "string" || !receipt.id) {
      console.error("[contact] Resend não retornou um identificador de envio.")
      return json({ ok: false, message: "Não foi possível confirmar o envio. Tente novamente." }, 502)
    }

    return json({ ok: true })
  } catch {
    console.error("[contact] Falha na comunicação com o serviço de e-mail.")
    return json({ ok: false, message: "Não foi possível confirmar o envio. Tente novamente." }, 502)
  } finally {
    clearTimeout(timeout)
  }
}
