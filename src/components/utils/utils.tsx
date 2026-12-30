import type { FormSchema } from "../contact/contact-element/contact-form"

export function formatDate(date: Date | undefined) {
  if (!date) {
    return ""
  }

  return date.toLocaleDateString("pt-Br", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

export function isValidDate(date: Date | undefined) {
  if (!date) {
    return false
  }
  return !isNaN(date.getTime())
}

export function createLinkToWhatsapp(data: FormSchema) {
  const {
    name,
    tel,
    email,
    company,
    family,
    locEnd,
    locInit,
    message,
    subject,
  } = data

  const url = encodeURIComponent(
    `Olá! 👋
Meu nome é *${name}* e estou entrando em contato pelo StayHomes.

🏢 *Empresa:* ${company}
👥 *Número de pessoas:* ${family}
📅 *Período da estadia:* ${formatDate(locInit)} até ${formatDate(locEnd)}
✉️ *E-mail:* ${email}
📞 *Telefone:* ${tel}
📝 *Assunto:* ${subject}

*Mensagem adicional:*
${message}

Fico no aguardo do retorno. Obrigado!`
  )
  // Formato internacional obrigatório: 55 (Brasil) + DDD + número
  const link = `https://api.whatsapp.com/send?phone=556294720252&text=${url}`
  return link
}
