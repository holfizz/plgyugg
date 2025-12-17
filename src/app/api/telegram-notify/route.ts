import { NextRequest, NextResponse } from 'next/server'

const TELEGRAM_BOT_TOKEN =
	process.env.TELEGRAM_BOT_TOKEN ||
	'8548325194:AAFitLt9ScUqeT2PZAPv_PnDldghJivbixg'
const ADMIN_CHAT_ID = process.env.TELEGRAM_ADMIN_CHAT_ID || '751385399'

interface CartItem {
	product: {
		id: string
		title: string
		price: number
	}
	quantity: number
	size: number
}

interface OrderData {
	cartItems: CartItem[]
	cartTotal: number
	method: 'whatsapp' | 'telegram'
}

export async function POST(request: NextRequest) {
	try {
		const orderData: OrderData = await request.json()

		// Формируем сообщение для админа
		let message = `🛒 НОВЫЙ ЗАКАЗ!\n\n`
		message += `📱 Способ связи: ${
			orderData.method === 'whatsapp' ? 'WhatsApp' : 'Telegram'
		}\n\n`
		message += `📦 Товары:\n`

		orderData.cartItems.forEach((item, index) => {
			message += `${index + 1}. ${item.product.title}\n`
			message += `   👟 Размер: ${item.size}\n`
			message += `   📊 Количество: ${item.quantity}\n`
			message += `   💰 Цена: ${item.product.price.toLocaleString()} ₽\n`
			message += `   🔗 Ссылка: https://ggoose.vercel.app/product/${item.product.id}\n\n`
		})

		message += `💵 ИТОГО: ${orderData.cartTotal.toLocaleString()} ₽\n\n`
		message += `⏰ Время заказа: ${new Date().toLocaleString('ru-RU', {
			timeZone: 'Europe/Moscow',
		})}`

		// Отправляем уведомление админу
		const telegramResponse = await fetch(
			`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
			{
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					chat_id: ADMIN_CHAT_ID,
					text: message,
					parse_mode: 'HTML',
					disable_web_page_preview: false,
				}),
			}
		)

		if (!telegramResponse.ok) {
			const errorData = await telegramResponse.json()
			console.error('Ошибка отправки в Telegram:', errorData)
			throw new Error('Не удалось отправить уведомление в Telegram')
		}

		return NextResponse.json({
			success: true,
			message: 'Уведомление отправлено',
		})
	} catch (error) {
		console.error('Ошибка API telegram-notify:', error)
		return NextResponse.json(
			{
				success: false,
				error: 'Ошибка отправки уведомления',
			},
			{ status: 500 }
		)
	}
}
