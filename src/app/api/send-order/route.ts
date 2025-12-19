import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

interface OrderItem {
	title: string
	size: number
	quantity: number
	total: number
}

interface OrderData {
	method: 'telegram' | 'whatsapp' | 'callback'
	customerName: string
	customerPhone: string
	items: OrderItem[]
	total: number
}

export async function POST(request: NextRequest) {
	try {
		const orderData = (await request.json()) as OrderData
		const { method, customerName, customerPhone, items, total } = orderData

		// Определяем способ оформления
		let methodText = ''
		if (method === 'telegram') {
			methodText = '📱 Telegram'
		} else if (method === 'whatsapp') {
			methodText = '💬 WhatsApp'
		} else if (method === 'callback') {
			methodText = '📞 Обратный звонок'
		}

		// Формируем сообщение для Telegram
		const telegramMessage = `
🛍 НОВЫЙ ЗАКАЗ

📋 Способ: ${methodText}
👤 Клиент: ${customerName}
📞 Телефон: ${customerPhone}

📦 Товары:
${items
	.map(
		(item: OrderItem) =>
			`• ${item.title}\n  Размер: ${item.size}, Кол-во: ${
				item.quantity
			}, Цена: ${item.total.toLocaleString()} ₽`
	)
	.join('\n\n')}

💰 Итого: ${total.toLocaleString()} ₽
		`.trim()

		// Отправка в Telegram бота
		const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
		const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '@plgymanager'

		if (TELEGRAM_BOT_TOKEN) {
			const telegramResponse = await fetch(
				`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
				{
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						chat_id: TELEGRAM_CHAT_ID,
						text: telegramMessage,
					}),
				}
			)

			if (!telegramResponse.ok) {
				console.error(
					'Failed to send to Telegram:',
					await telegramResponse.text()
				)
			}
		}

		// Отправка на email через Resend
		const RESEND_API_KEY = process.env.RESEND_API_KEY
		const EMAIL_TO = process.env.EMAIL || 'revaz.khubaev@mail.ru'

		if (RESEND_API_KEY) {
			try {
				const resend = new Resend(RESEND_API_KEY)

				const emailHtml = `
					<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
						<h1 style="color: #000; font-size: 24px; font-weight: 300; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 20px;">
							🛍 Новый заказ UGG
						</h1>
						
						<div style="background: #f5f5f5; padding: 20px; margin-bottom: 20px;">
							<p style="margin: 5px 0;"><strong>Способ оформления:</strong> ${methodText}</p>
							<p style="margin: 5px 0;"><strong>Клиент:</strong> ${customerName}</p>
							<p style="margin: 5px 0;"><strong>Телефон:</strong> ${customerPhone}</p>
						</div>

						<h2 style="font-size: 18px; font-weight: 300; text-transform: uppercase; letter-spacing: 1px; margin: 20px 0 10px;">
							Товары в заказе:
						</h2>

						<table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
							${items
								.map(
									(item: OrderItem) => `
								<tr style="border-bottom: 1px solid #e0e0e0;">
									<td style="padding: 15px 0;">
										<strong>${item.title}</strong><br/>
										<span style="color: #666; font-size: 14px;">Размер: ${
											item.size
										} | Количество: ${item.quantity}</span>
									</td>
									<td style="padding: 15px 0; text-align: right;">
										${item.total.toLocaleString()} ₽
									</td>
								</tr>
							`
								)
								.join('')}
						</table>

						<div style="background: #000; color: #fff; padding: 20px; text-align: right;">
							<p style="margin: 0; font-size: 18px;">
								<strong>ИТОГО: ${total.toLocaleString()} ₽</strong>
							</p>
						</div>

						<p style="color: #666; font-size: 12px; margin-top: 20px;">
							Это автоматическое уведомление с сайта UGG Russia
						</p>
					</div>
				`

				await resend.emails.send({
					from: 'UGG Russia <onboarding@resend.dev>',
					to: EMAIL_TO,
					subject: `Новый заказ UGG - ${methodText}`,
					html: emailHtml,
				})
			} catch (emailError) {
				console.error('Failed to send email:', emailError)
			}
		}

		return NextResponse.json({ success: true })
	} catch (error) {
		console.error('Error sending order:', error)
		return NextResponse.json(
			{ success: false, error: 'Failed to send order' },
			{ status: 500 }
		)
	}
}
