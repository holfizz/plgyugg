'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'

interface ProductCardProps {
	id: string
	title: string
	price: number
	oldPrice?: number
	images: string[]
	category: string
}

const formatPrice = (price: number): string => {
	return new Intl.NumberFormat('ru-RU', {
		style: 'currency',
		currency: 'RUB',
		minimumFractionDigits: 0,
	}).format(price)
}

const ProductCard = ({
	id,
	title,
	price,
	oldPrice,
	images,
	category,
}: ProductCardProps) => {
	const [currentImageIndex, setCurrentImageIndex] = useState(0)
	const [isHovered, setIsHovered] = useState(false)

	const handleMouseEnter = () => setIsHovered(true)
	const handleMouseLeave = () => {
		setIsHovered(false)
		setCurrentImageIndex(0)
	}

	const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
		if (isHovered && images.length > 1) {
			const rect = e.currentTarget.getBoundingClientRect()
			const x = e.clientX - rect.left
			const width = rect.width
			const maxImages = Math.min(3, images.length)
			const zoneWidth = width / maxImages
			const zoneIndex = Math.floor(x / zoneWidth)
			const newIndex = Math.min(zoneIndex, maxImages - 1)
			if (newIndex !== currentImageIndex) setCurrentImageIndex(newIndex)
		}
	}

	const productJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'Product',
		name: title,
		description: `${title} - обувь UGG из коллекции ${category}.`,
		image: images.slice(0, 3),
		sku: id,
		brand: { '@type': 'Brand', name: 'UGG' },
		offers: {
			'@type': 'Offer',
			price: price,
			priceCurrency: 'RUB',
			availability: 'https://schema.org/InStock',
			url: `https://plgyugg.vercel.app/product/${id}`,
		},
	}

	const generateImageAlt = (imageIndex: number) => {
		const baseAlt = `${title} - ${
			category === 'women' ? 'женская' : 'мужская'
		} обувь UGG`
		const details = ['основное фото', 'вид сбоку', 'вид сзади']
		return `${baseAlt}, ${details[imageIndex] || `фото ${imageIndex + 1}`}`
	}

	return (
		<motion.article
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			className='group'
			itemScope
			itemType='https://schema.org/Product'
		>
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
			/>

			<Link href={`/product/${id}`} aria-label={`Подробнее о товаре ${title}`}>
				<div
					className='relative overflow-hidden bg-stone-50 rounded-lg aspect-square mb-4'
					onMouseEnter={handleMouseEnter}
					onMouseLeave={handleMouseLeave}
					onMouseMove={handleMouseMove}
				>
					<motion.div
						animate={{ opacity: isHovered ? 0 : 1 }}
						transition={{ duration: 0.3 }}
						className='absolute inset-0 z-10'
					>
						<img
							src={images[0]}
							alt={generateImageAlt(0)}
							className='absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105'
						/>
					</motion.div>
					<motion.div
						animate={{ opacity: isHovered ? 1 : 0 }}
						transition={{ duration: 0.3 }}
						className='absolute inset-0'
					>
						<img
							src={images[currentImageIndex]}
							alt={generateImageAlt(currentImageIndex)}
							className='absolute inset-0 w-full h-full object-contain p-4'
						/>
					</motion.div>
				</div>

				<div className='px-1'>
					<h3
						className='text-sm font-medium text-gray-900 truncate'
						itemProp='name'
					>
						{title}
					</h3>
					<div
						className='mt-1 flex justify-between items-center'
						itemProp='offers'
						itemScope
						itemType='https://schema.org/Offer'
					>
						<div className='flex items-center gap-2'>
							{oldPrice && (
								<span className='text-sm text-gray-500 line-through'>
									{formatPrice(oldPrice)}
								</span>
							)}
							<span
								className='text-md font-bold text-red-600'
								itemProp='price'
								content={price.toString()}
							>
								{formatPrice(price)}
							</span>
							<meta itemProp='priceCurrency' content='RUB' />
							<meta
								itemProp='availability'
								content='https://schema.org/InStock'
							/>
						</div>
						<span className='text-xs uppercase text-gray-500'>
							{category === 'women'
								? 'Женская'
								: category === 'men'
								? 'Мужская'
								: 'Детская'}{' '}
							коллекция
						</span>
					</div>
					<meta itemProp='brand' content='UGG' />
					<meta itemProp='sku' content={id} />
				</div>
			</Link>
		</motion.article>
	)
}

export default ProductCard
