import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Product } from '../data/products'

interface CartItem {
	product: Product
	quantity: number
	size: number
}

interface Notification {
	id: string
	message: string
	type: 'success' | 'error' | 'info'
	timeout?: number
}

interface StoreState {
	cartItems: CartItem[]
	wishlistItems: Product[]
	notifications: Notification[] // Добавляем массив уведомлений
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
	sendOrderToTelegram: (username: string) => void
	// Новые функции для работы с уведомлениями
	addNotification: (
		message: string,
		type: 'success' | 'error' | 'info',
		timeout?: number
	) => void
	removeNotification: (id: string) => void
}

export const useStore = create<StoreState>()(
	persist(
		(set, get) => ({
			cartItems: [],
			wishlistItems: [],
			notifications: [], // Инициализируем пустой массив уведомлений

			addToCart: (product, size) => {
				const { cartItems } = get()
				const existingItemIndex = cartItems.findIndex(
					item => item.product.id === product.id && item.size === size
				)

				if (existingItemIndex !== -1) {
					// Если товар уже есть, увеличиваем количество
					const updatedItems = [...cartItems]
					updatedItems[existingItemIndex].quantity += 1
					set({ cartItems: updatedItems })
					// Добавляем уведомление
					get().addNotification(
						`Товар "${product.title}" (размер: ${size}) - количество увеличено`,
						'success'
					)
				} else {
					// Если товара нет, добавляем новый
					set({ cartItems: [...cartItems, { product, quantity: 1, size }] })
					// Добавляем уведомление
					get().addNotification(
						`Товар "${product.title}" (размер: ${size}) добавлен в корзину`,
						'success'
					)
				}
			},

			removeFromCart: (productId, size) => {
				const { cartItems } = get()
				const itemToRemove = cartItems.find(
					item => item.product.id === productId && item.size === size
				)

				set({
					cartItems: cartItems.filter(
						item => !(item.product.id === productId && item.size === size)
					),
				})

				if (itemToRemove) {
					get().addNotification(
						`Товар "${itemToRemove.product.title}" удален из корзины`,
						'info'
					)
				}
			},

			increaseQuantity: (productId, size) => {
				const { cartItems } = get()
				set({
					cartItems: cartItems.map(item =>
						item.product.id === productId && item.size === size
							? { ...item, quantity: item.quantity + 1 }
							: item
					),
				})
			},

			decreaseQuantity: (productId, size) => {
				const { cartItems } = get()
				set({
					cartItems: cartItems.map(item =>
						item.product.id === productId &&
						item.size === size &&
						item.quantity > 1
							? { ...item, quantity: item.quantity - 1 }
							: item
					),
				})
			},

			clearCart: () => {
				set({ cartItems: [] })
				get().addNotification('Корзина очищена', 'info')
			},

			addToWishlist: product => {
				const { wishlistItems } = get()
				if (!get().isInWishlist(product.id)) {
					set({ wishlistItems: [...wishlistItems, product] })
					// Добавляем уведомление
					get().addNotification(
						`Товар "${product.title}" добавлен в избранное`,
						'success'
					)
				}
			},

			removeFromWishlist: productId => {
				const { wishlistItems } = get()
				const productToRemove = wishlistItems.find(
					item => item.id === productId
				)

				set({
					wishlistItems: wishlistItems.filter(item => item.id !== productId),
				})

				if (productToRemove) {
					get().addNotification(
						`Товар "${productToRemove.title}" удален из избранного`,
						'info'
					)
				}
			},

			isInWishlist: productId => {
				return get().wishlistItems.some(item => item.id === productId)
			},

			// Функции для работы с уведомлениями
			addNotification: (message, type, timeout = 3000) => {
				const id = Math.random().toString(36).substring(2, 9)
				set(state => ({
					notifications: [
						...state.notifications,
						{ id, message, type, timeout },
					],
				}))

				// Автоматически удаляем уведомление через заданный timeout
				if (timeout > 0) {
					setTimeout(() => {
						get().removeNotification(id)
					}, timeout)
				}

				return id
			},

			removeNotification: id => {
				set(state => ({
					notifications: state.notifications.filter(n => n.id !== id),
				}))
			},

			// Вычисляемые свойства
			get cartTotal() {
				return get().cartItems.reduce(
					(total, item) => total + item.product.price * item.quantity,
					0
				)
			},

			get cartCount() {
				return get().cartItems.reduce((total, item) => total + item.quantity, 0)
			},

			get wishlistCount() {
				return get().wishlistItems.length
			},

			sendOrderToTelegram: username => {
				const { cartItems } = get()

				if (cartItems.length === 0) return

				try {
					// Создаем компактное сообщение на английском языке
					let message = 'Hello! I would like to place an order:\n\n'

					// Добавляем товары в более компактном формате
					cartItems.forEach((item, index) => {
						message += `${index + 1}. ${item.product.title} - Size: ${
							item.size
						}, Quantity: ${item.quantity}, Price: ${item.product.price} RUB\n`
					})

					// Добавляем итоговую сумму
					const totalPrice = get().cartTotal
					message += `\nTotal: ${totalPrice} RUB\n\n`

					// Добавляем ссылки на товары
					message += 'Links: '
					cartItems.forEach((item, index) => {
						if (index > 0) message += ', '
						message += `${window.location.origin}/product/${item.product.id}`
					})

					// Кодируем сообщение для URL
					const encodedMessage = encodeURIComponent(message)

					// Формируем полный URL
					const fullUrl = `https://t.me/${username}?text=${encodedMessage}`

					// Выводим в консоль для отладки
					console.log('Отправка заказа в Telegram через Zustand:')
					console.log('Текст сообщения:', message)
					console.log('Полный URL:', fullUrl)
					console.log('Длина URL:', fullUrl.length)

					// Если URL слишком длинный, используем короткий вариант
					if (fullUrl.length > 2000) {
						console.log('URL слишком длинный, используем короткий вариант')
						sendShortTelegramMessage(username, totalPrice)
					} else {
						// Открываем ссылку в Telegram
						window.open(fullUrl, '_blank')
					}

					get().addNotification('Заказ отправлен в Telegram', 'success')
				} catch (error) {
					console.error('Ошибка при отправке заказа в Telegram:', error)
					// Используем резервный метод
					const totalPrice = get().cartTotal
					sendShortTelegramMessage(username, totalPrice)
					get().addNotification(
						'Произошла ошибка при отправке полного заказа. Отправлено короткое сообщение.',
						'error'
					)
				}
			},
		}),
		{
			name: 'golden-goose-storage', // имя в localStorage
		}
	)
)

// Добавляем вспомогательную функцию после создания основного стора
const sendShortTelegramMessage = (username: string, totalPrice: number) => {
	// Создаем минимальное сообщение на английском
	const message = `Hello! I would like to place an order for a total amount: ${totalPrice} RUB`

	// Кодируем сообщение для URL
	const encodedMessage = encodeURIComponent(message)

	// Создаем финальный URL
	const shortUrl = `https://t.me/${username}?text=${encodedMessage}`

	console.log('Отправка короткого сообщения в Telegram:', shortUrl)

	// Открываем в новой вкладке
	window.open(shortUrl, '_blank')
}
