/**
 * Утилиты для работы с изображениями, включая поддержку HEIC
 */

/**
 * Проверяет, является ли URL HEIC изображением
 */
export const isHeicImage = (url: string): boolean => {
	return url.toLowerCase().includes('.heic')
}

/**
 * Конвертирует HEIC URL в поддерживаемый формат через Cloudinary
 * Cloudinary автоматически конвертирует HEIC в WebP/JPEG
 */
export const convertHeicUrl = (url: string): string => {
	if (!isHeicImage(url)) {
		return url
	}

	// Если это Cloudinary URL с HEIC, добавляем параметры для автоконвертации
	if (url.includes('res.cloudinary.com')) {
		// Извлекаем части URL
		const urlParts = url.split('/upload/')
		if (urlParts.length === 2) {
			const [baseUrl, imagePath] = urlParts
			// Добавляем параметры трансформации для конвертации в WebP с fallback на JPEG
			return `${baseUrl}/upload/f_auto,q_auto/${imagePath}`
		}
	}

	return url
}

/**
 * Получает оптимизированный URL изображения с учетом размера и формата
 */
export const getOptimizedImageUrl = (
	url: string,
	width?: number,
	height?: number,
	quality: number = 80
): string => {
	const convertedUrl = convertHeicUrl(url)

	if (!convertedUrl.includes('res.cloudinary.com')) {
		return convertedUrl
	}

	const urlParts = convertedUrl.split('/upload/')
	if (urlParts.length !== 2) {
		return convertedUrl
	}

	const [baseUrl, imagePath] = urlParts
	const transformations = ['f_auto', `q_${quality}`]

	if (width) {
		transformations.push(`w_${width}`)
	}
	if (height) {
		transformations.push(`h_${height}`)
	}

	// Добавляем crop для лучшего отображения
	if (width && height) {
		transformations.push('c_fill')
	}

	return `${baseUrl}/upload/${transformations.join(',')}/${imagePath}`
}

/**
 * Генерирует srcSet для responsive изображений
 */
export const generateSrcSet = (
	url: string,
	sizes: number[] = [640, 750, 828, 1080, 1200]
): string => {
	return sizes
		.map(size => `${getOptimizedImageUrl(url, size)} ${size}w`)
		.join(', ')
}

/**
 * Проверяет, загружено ли изображение
 */
export const isImageLoaded = (url: string): Promise<boolean> => {
	return new Promise(resolve => {
		const img = new Image()
		img.onload = () => resolve(true)
		img.onerror = () => resolve(false)
		img.src = convertHeicUrl(url)
	})
}

/**
 * Предзагружает изображение
 */
export const preloadImage = (url: string): Promise<void> => {
	return new Promise((resolve, reject) => {
		const img = new Image()
		img.onload = () => resolve()
		img.onerror = reject
		img.src = convertHeicUrl(url)
	})
}
