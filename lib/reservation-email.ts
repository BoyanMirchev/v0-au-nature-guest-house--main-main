import { Resend } from "resend"

const RESERVATION_NOTIFY_EMAIL = "szp@abv.bg"
const DEFAULT_FROM_EMAIL = "Au Nature <onboarding@resend.dev>"

export type ReservationEmailDetails = {
  id?: string | number
  name: string
  email: string
  phone: string
  checkIn: string
  checkOut: string
  guests: string
  message: string
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString("bg-BG", { day: "2-digit", month: "2-digit", year: "numeric" })
}

function buildRows(details: ReservationEmailDetails) {
  return [
    ["Име и фамилия", details.name],
    ["Телефон", details.phone],
    ["Имейл", details.email],
    ["Дата на настаняване", formatDate(details.checkIn)],
    ["Дата на напускане", formatDate(details.checkOut)],
    ["Брой гости", details.guests],
    ["Допълнителна информация", details.message || "—"],
  ] as const
}

function buildHtml(details: ReservationEmailDetails) {
  const rows = buildRows(details)
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;color:#6b5b55;white-space:nowrap;vertical-align:top;">${label}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #eee;color:#2b211e;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("")

  return `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;">
      <div style="background:#8b3e36;color:#ffffff;padding:20px 24px;">
        <h1 style="margin:0;font-size:22px;font-weight:normal;">Нова резервация — Au Nature</h1>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:15px;line-height:1.5;">${rows}</table>
      <p style="color:#6b5b55;font-size:13px;padding:16px 12px;margin:0;">
        Отговорете на този имейл, за да пишете директно на госта.
      </p>
    </div>`
}

function buildText(details: ReservationEmailDetails) {
  return [
    "Нова резервация — Au Nature",
    "",
    ...buildRows(details).map(([label, value]) => `${label}: ${value}`),
  ].join("\n")
}

export async function sendReservationNotification(details: ReservationEmailDetails) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.warn("RESEND_API_KEY is not set; skipping reservation email notification")
    return
  }

  const resend = new Resend(apiKey)
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL,
    to: RESERVATION_NOTIFY_EMAIL,
    replyTo: details.email,
    subject: `Нова резервация: ${details.name} (${formatDate(details.checkIn)} – ${formatDate(details.checkOut)})`,
    html: buildHtml(details),
    text: buildText(details),
  })

  if (error) {
    throw new Error(`Resend error: ${error.message}`)
  }
}
