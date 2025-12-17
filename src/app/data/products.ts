export interface Product {
	id: string
	title: string
	description: string
	price: number
	oldPrice?: number
	images: string[]
	category: 'women' | 'men' | 'kids'
	collection: string
	sizes: number[]
	isNew?: boolean
	isBestseller?: boolean
}

// Импортируем данные из JSON
import productsData from '../../../ugg_products.json'

interface JsonProduct {
	name: string
	model: string
	price: string
	old_price: string | null
	sizes: Array<{ size: string; available: boolean }>
	local_image: string | null
}

// Фильтруем данные - убираем записи без изображений
const validProductsData = (productsData as JsonProduct[]).filter(
	item => item.local_image !== null
)

// Преобразуем данные из JSON в формат Product
const transformedProducts = validProductsData.map(
	(item: JsonProduct, index: number) => {
		// Определяем категорию на основе размеров
		const firstSize = parseInt(
			item.sizes[0]?.size?.replace(/[()]/g, '') || '36'
		)
		const category: 'women' | 'men' | 'kids' =
			firstSize >= 41 ? 'men' : firstSize <= 35 ? 'kids' : 'women'

		// Извлекаем коллекцию из модели
		const collection = item.model || 'Classic'

		// Преобразуем размеры
		const sizes = item.sizes
			.filter(s => s.available)
			.map(s => parseInt(s.size.replace(/[()]/g, '')))

		// Генерируем ID из названия
		const id = item.name
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, '')

		// Парсим цену
		const price = parseInt(item.price.replace(/[^\d]/g, ''))
		const oldPrice = item.old_price
			? parseInt(item.old_price.replace(/[^\d]/g, ''))
			: undefined

		// Используем локальное изображение
		const images = [`/${item.local_image}`]

		return {
			id,
			title: item.name,
			description: `${item.name} - премиальная обувь UGG. Модель ${collection}. Высокое качество материалов и непревзойденный комфорт.`,
			price,
			oldPrice,
			images,
			category,
			collection,
			sizes,
			isNew: index < 20, // Первые 20 товаров помечаем как новые
			isBestseller: index % 5 === 0, // Каждый 5-й товар - бестселлер
		}
	}
)

// Удаляем дубликаты по ID (оставляем только первое вхождение)
export const products: Product[] = transformedProducts.filter(
	(product, index, self) => index === self.findIndex(p => p.id === product.id)
)
