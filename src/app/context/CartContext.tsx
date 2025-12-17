'use client'

import React, {
	createContext,
	ReactNode,
	useContext,
	useEffect,
	useState,
} from 'react'
import { Product } from '../data/products'

interface CartItem {
	product: Product
	quantity: number
	size: number
}

interface CartContextType {
	cartItems: CartItem[]
	wishlistItems: Product[]
	addToCart: (product: Product, size: number) => void
	removeFromCart: (productId: string, size: number) => void
	increaseQuantity: (productId: string, size: number) => void
	decreaseQuantity: (productId: string, size: number) => void
	clearCart: () => void
	addToWishlist: (product: Product) => void
	removeFromWishlist: (productId: string) => void
	isInWishlist: (productId: string) => boolean
	cartTotal: number
	cartCount: number
	wishlistCount: number
	sendOrderToWhatsApp: () => void
	sendOrderToTelegram: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider: React.FC<{ children: ReactNode }> = ({
	children,
}) => {
	const [cartItems, setCartItems] = useState<CartItem[]>([])
	const [wishlistItems, setWishlistItems] = useState<Product[]>([])
	const [isClient, setIsClient] = useState(false)

	// Инициализация на клиенте
	useEffect(() => {
		setIsClient(true)
		const savedCart = localStorage.getItem('cart')
		const savedWishlist = localStorage.getItem('wishlist')

		if (savedCart) {
			try {
				setCartItems(JSON.parse(savedCart))
			} catch (error) {
				console.error('Ошибка при загрузке корзины из localStorage:', error)
				localStorage.removeItem('cart')
			}
		}

		if (savedWishlist) {
			try {
				setWishlistItems(JSON.parse(savedWishlist))
			} catch (error) {
				console.error('Ошибка при загрузке избранного из localStorage:', error)
				localStorage.removeItem('wishlist')
			}
		}
	}, [])

	// Сохранение корзины в localStorage при изменении
	useEffect(() => {
		if (isClient) {
			localStorage.setItem('cart', JSON.stringify(cartItems))
		}
	}, [cartItems, isClient])

	// Сохранение избранного в localStorage при изменении
	useEffect(() => {
		if (isClient) {
			localStorage.setItem('wishlist', JSON.stringify(wishlistItems))
		}
	}, [wishlistItems, isClient])

	// Общая сумма корзины
	const cartTotal = cartItems.reduce(
		(total, item) => total + item.product.price * item.quantity,
		0
	)

	// Общее количество товаров в корзине
	const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

	// Количество товаров в избранном
	const wishlistCount = wishlistItems.length

	const addToCart = (product: Product, size: number) => {
		setCartItems(prevItems => {
			// Проверяем, есть ли уже такой товар в корзине с таким же размером
			const existingItemIndex = prevItems.findIndex(
				item => item.product.id === product.id && item.size === size
			)

			if (existingItemIndex !== -1) {
				// Если товар уже есть, увеличиваем количество
				const updatedItems = [...prevItems]
				updatedItems[existingItemIndex].quantity += 1
				return updatedItems
			} else {
				// Если товара нет, добавляем новый
				return [...prevItems, { product, quantity: 1, size }]
			}
		})
	}

	const removeFromCart = (productId: string, size: number) => {
		setCartItems(prevItems =>
			prevItems.filter(
				item => !(item.product.id === productId && item.size === size)
			)
		)
	}

	const increaseQuantity = (productId: string, size: number) => {
		setCartItems(prevItems =>
			prevItems.map(item =>
				item.product.id === productId && item.size === size
					? { ...item, quantity: item.quantity + 1 }
					: item
			)
		)
	}

	const decreaseQuantity = (productId: string, size: number) => {
		setCartItems(prevItems =>
			prevItems.map(item =>
				item.product.id === productId && item.size === size && item.quantity > 1
					? { ...item, quantity: item.quantity - 1 }
					: item
			)
		)
	}

	const clearCart = () => {
		setCartItems([])
	}

	const addToWishlist = (product: Product) => {
		if (!isInWishlist(product.id)) {
			setWishlistItems(prevItems => [...prevItems, product])
		}
	}

	const removeFromWishlist = (productId: string) => {
		setWishlistItems(prevItems =>
			prevItems.filter(item => item.id !== productId)
		)
	}

	const isInWishlist = (productId: string) => {
		return wishlistItems.some(item => item.id === productId)
	}

	// Отправка заказа в WhatsApp
	const sendOrderToWhatsApp = () => {
		if (cartItems.length > 0) {
			try {
				const phoneNumber = '79888778089' // Номер телефона для WhatsApp

				let message = 'Здравствуйте! Хочу сделать заказ:\n\n'

				cartItems.forEach(item => {
					message += `- ${item.product.title}\n`
					message += `  Размер: ${item.size}, Количество: ${
						item.quantity
					}, Цена: ${item.product.price.toLocaleString()} ₽\n`
					message += `  Ссылка: ${window.location.origin}/product/${item.product.id}\n\n`
				})

				message += `\nИтого: ${cartTotal.toLocaleString()} ₽`

				const encodedMessage = encodeURIComponent(message)

				// СРАЗУ открываем WhatsApp (без ожидания)
				window.open(
					`https://wa.me/${phoneNumber}?text=${encodedMessage}`,
					'_blank'
				)

				// Параллельно отправляем уведомление админу (не ждем ответа)
				sendNotificationToAdmin('whatsapp').catch(error => {
					console.error('Ошибка при отправке уведомления админу:', error)
				})
			} catch (error) {
				console.error('Ошибка при отправке заказа в WhatsApp:', error)
			}
		}
	}

	// Отправка заказа в Telegram
	const sendOrderToTelegram = () => {
		if (cartItems.length > 0) {
			try {
				const telegramUsername = 'lllovaaa'

				// Формируем сообщение на русском языке
				let message = 'Здравствуйте! Хочу сделать заказ:\n\n'

				cartItems.forEach((item, index) => {
					message += `${index + 1}. ${item.product.title}\n`
					message += `   Размер: ${item.size}\n`
					message += `   Количество: ${item.quantity}\n`
					message += `   Цена: ${item.product.price.toLocaleString()} ₽\n\n`
				})

				message += `Итого: ${cartTotal.toLocaleString()} ₽\n\n`
				message += `Ссылки на товары:\n`

				cartItems.forEach((item, index) => {
					message += `${index + 1}. ${window.location.origin}/product/${
						item.product.id
					}\n`
				})

				// Используем правильное кодирование для русского текста
				const encodedMessage = encodeURIComponent(message)
				const fullUrl = `https://t.me/${telegramUsername}?text=${encodedMessage}`

				console.log('Отправка заказа в Telegram (русский):')
				console.log('Текст сообщения:', message)
				console.log('Длина URL:', fullUrl.length)

				// СРАЗУ открываем Telegram (без ожидания)
				if (fullUrl.length > 2000) {
					console.log('URL слишком длинный, используем короткий вариант')
					sendShortTelegramMessage()
				} else {
					window.open(fullUrl, '_blank')
				}

				// Параллельно отправляем уведомление админу (не ждем ответа)
				sendNotificationToAdmin('telegram').catch(error => {
					console.error('Ошибка при отправке уведомления админу:', error)
				})
			} catch (error) {
				console.error('Ошибка при отправке заказа в Telegram:', error)
				// Пробуем использовать резервный метод
				sendShortTelegramMessage()
			}
		}
	}

	const sendShortTelegramMessage = () => {
		const telegramUsername = 'lllovaaa'

		const message = `Здравствуйте! Хочу сделать заказ на сумму: ${cartTotal.toLocaleString()} ₽`
		const encodedMessage = encodeURIComponent(message)

		const shortUrl = `https://t.me/${telegramUsername}?text=${encodedMessage}`

		console.log('Отправка короткого сообщения в Telegram:', shortUrl)

		window.open(shortUrl, '_blank')
	}

	// Функция для отправки уведомления админу
	const sendNotificationToAdmin = async (method: 'whatsapp' | 'telegram') => {
		try {
			const response = await fetch('/api/telegram-notify', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					cartItems,
					cartTotal,
					method,
				}),
			})

			if (!response.ok) {
				throw new Error('Не удалось отправить уведомление')
			}

			console.log('Уведомление админу отправлено успешно')
		} catch (error) {
			console.error('Ошибка отправки уведомления админу:', error)
		}
	}

	const contextValue: CartContextType = {
		cartItems,
		wishlistItems,
		addToCart,
		removeFromCart,
		increaseQuantity,
		decreaseQuantity,
		clearCart,
		addToWishlist,
		removeFromWishlist,
		isInWishlist,
		cartTotal,
		cartCount,
		wishlistCount,
		sendOrderToWhatsApp,
		sendOrderToTelegram,
	}

	return (
		<CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
	)
}

export const useCart = (): CartContextType => {
	const context = useContext(CartContext)
	if (context === undefined) {
		throw new Error('useCart должен использоваться внутри CartProvider')
	}
	return context
}
