import { MetadataRoute } from 'next'
import { products } from './data/products'

export default function sitemap(): MetadataRoute.Sitemap {
	// Базовый URL сайта
	const baseUrl = 'https://plgyugg.vercel.app'

	// Получаем текущую дату для lastModified
	const currentDate = new Date()

	// Определяем основные статические страницы
	const staticPages = [
		{
			url: baseUrl,
			lastModified: currentDate,
			changeFrequency: 'daily' as const,
			priority: 1.0,
		},

		{
			url: `${baseUrl}/women`,
			lastModified: currentDate,
			changeFrequency: 'daily' as const,
			priority: 0.8,
		},
		{
			url: `${baseUrl}/men`,
			lastModified: currentDate,
			changeFrequency: 'daily' as const,
			priority: 0.8,
		},

		{
			url: `${baseUrl}/about`,
			lastModified: currentDate,
			changeFrequency: 'monthly' as const,
			priority: 0.6,
		},
		{
			url: `${baseUrl}/collections`,
			lastModified: currentDate,
			changeFrequency: 'weekly' as const,
			priority: 0.7,
		},

		{
			url: `${baseUrl}/size-guide`,
			lastModified: currentDate,
			changeFrequency: 'monthly' as const,
			priority: 0.7,
		},
		{
			url: `${baseUrl}/contacts`,
			lastModified: currentDate,
			changeFrequency: 'monthly' as const,
			priority: 0.5,
		},
		{
			url: `${baseUrl}/cart`,
			lastModified: currentDate,
			changeFrequency: 'yearly' as const,
			priority: 0.3,
		},
		{
			url: `${baseUrl}/favorites`,
			lastModified: currentDate,
			changeFrequency: 'yearly' as const,
			priority: 0.3,
		},
	]

	// Генерируем URL для всех продуктов
	const productPages = products.map(product => {
		return {
			url: `${baseUrl}/product/${product.id}`,
			lastModified: currentDate,
			changeFrequency: 'weekly' as const,
			priority: 0.9,
		}
	})

	// Объединяем все страницы
	return [...staticPages, ...productPages]
}
