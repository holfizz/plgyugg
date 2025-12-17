'use client'

import { useEffect, useState } from 'react'

interface PreloadOptions {
	priority?: boolean
	quality?: number
	lazy?: boolean
}

// Кэш для предзагруженных изображений
const imageCache = new Map<string, boolean>()

// Функция для создания оптимизированного URL
const createOptimizedUrl = (src: string, quality: number = 75) => {
	if (!src.includes('res.cloudinary.com')) {
		return src
	}

	const optimizations = [
		'f_auto',
		'q_auto:good',
		`q_${quality}`,
		'c_fill',
		'g_auto',
		'dpr_auto',
	].join(',')

	return src.replace('/upload/', `/upload/${optimizations}/`)
}

// Функция предзагрузки одного изображения
const preloadImage = (src: string, quality: number = 75): Promise<void> => {
	return new Promise((resolve, reject) => {
		const optimizedSrc = createOptimizedUrl(src, quality)

		// Проверяем кэш
		if (imageCache.has(optimizedSrc)) {
			resolve()
			return
		}

		const img = new Image()

		img.onload = () => {
			imageCache.set(optimizedSrc, true)
			resolve()
		}

		img.onerror = () => {
			reject(new Error(`Failed to load image: ${optimizedSrc}`))
		}

		img.src = optimizedSrc
	})
}

// Хук для предзагрузки массива изображений
export const useImagePreloader = (
	images: string[],
	options: PreloadOptions = {}
) => {
	const { priority = false, quality = 75, lazy = true } = options
	const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set())
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		if (!images.length) return

		const loadImages = async () => {
			setIsLoading(true)
			setError(null)

			try {
				if (priority) {
					// Загружаем все изображения параллельно для приоритетных
					await Promise.all(images.map(src => preloadImage(src, quality)))
					setLoadedImages(new Set(images))
				} else if (lazy) {
					// Ленивая загрузка по одному изображению
					const loaded = new Set<string>()

					for (const src of images) {
						try {
							await preloadImage(src, quality)
							loaded.add(src)
							setLoadedImages(new Set(loaded))
						} catch {
							console.warn(`Failed to preload image: ${src}`)
						}
					}
				} else {
					// Обычная загрузка всех изображений
					const results = await Promise.allSettled(
						images.map(src => preloadImage(src, quality))
					)

					const loaded = new Set<string>()
					results.forEach((result, index) => {
						if (result.status === 'fulfilled') {
							loaded.add(images[index])
						}
					})

					setLoadedImages(loaded)
				}
			} catch (err) {
				setError(err instanceof Error ? err.message : 'Unknown error')
			} finally {
				setIsLoading(false)
			}
		}

		loadImages()
	}, [images, priority, quality, lazy])

	return {
		loadedImages,
		isLoading,
		error,
		isImageLoaded: (src: string) => loadedImages.has(src),
		preloadedCount: loadedImages.size,
		totalCount: images.length,
		progress: images.length > 0 ? (loadedImages.size / images.length) * 100 : 0,
	}
}

// Хук для предзагрузки изображений продуктов
export const useProductImagesPreloader = (
	products: Array<{ images?: string[] }>
) => {
	const images = products.flatMap(product => product.images?.slice(0, 2) || [])

	return useImagePreloader(images, {
		priority: false,
		quality: 75,
		lazy: true,
	})
}

// Функция для предзагрузки критических изображений
export const preloadCriticalImages = (images: string[]) => {
	images.forEach(src => {
		const link = document.createElement('link')
		link.rel = 'preload'
		link.as = 'image'
		link.href = createOptimizedUrl(src, 85) // Высокое качество для критических изображений
		document.head.appendChild(link)
	})
}
