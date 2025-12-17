'use client'

import { motion } from 'framer-motion'
import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import BreadcrumbsSchema from '../components/BreadcrumbsSchema'
import Layout from '../components/Layout'
import { useCart } from '../context/CartContext'
import { Product, products } from '../data/products'

const generateRating = (productId: string) => {
	let hash = 0
	for (let i = 0; i < productId.length; i++) {
		const char = productId.charCodeAt(i)
		hash = (hash << 5) - hash + char
		hash = hash & hash
	}
	const normalized = Math.abs(hash) % 21
	const rating = (4.8 + normalized / 100).toFixed(1)
	return rating
}

export default function SuperStarCollectionPage() {
	const { addToWishlist, isInWishlist, removeFromWishlist } = useCart()
	const [loading, setLoading] = useState(true)
	const [superStarProducts, setSuperStarProducts] = useState<Product[]>([])

	useEffect(() => {
		const filteredProducts = products.filter(
			product => product.collection === 'superstar'
		)
		setSuperStarProducts(filteredProducts)
		setLoading(false)
	}, [])

	const formatPrice = (price: number) => price.toLocaleString('ru-RU') + ' ₽'

	const handleWishlistToggle = (product: Product) => {
		if (isInWishlist(product.id)) removeFromWishlist(product.id)
		else addToWishlist(product)
	}

	const pageTitle = 'Коллекция Super-Star от Golden Goose'
	const pageDescription = 'Культовая коллекция Super-Star от Golden Goose.'

	const categoryJsonLd = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'Коллекция Super-Star от Golden Goose',
		description: pageDescription,
		numberOfItems: superStarProducts.length,
		itemListElement: superStarProducts.map((product, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			item: {
				'@type': 'Product',
				name: product.title,
				image: product.images[0],
				offers: {
					'@type': 'Offer',
					price: product.price,
					priceCurrency: 'RUB',
					availability: 'https://schema.org/InStock',
				},
			},
		})),
	}

	const breadcrumbItems = [
		{ name: 'Главная', url: 'https://goldengoose.ru/', position: 1 },
		{
			name: 'Коллекции',
			url: 'https://goldengoose.ru/collections',
			position: 2,
		},
		{
			name: 'Super-Star',
			url: 'https://goldengoose.ru/super-star',
			position: 3,
		},
	]

	return (
		<Layout>
			<Head>
				<title>{pageTitle}</title>
				<meta name='description' content={pageDescription} />
				<link rel='canonical' href='https://goldengoose.ru/super-star' />
			</Head>

			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryJsonLd) }}
			/>
			<BreadcrumbsSchema items={breadcrumbItems} />

			<div className='relative h-[400px] md:h-[500px] mb-16'>
				<img
					src='https://res.cloudinary.com/dfnjuixu5/image/upload/v1747062293/IMG_2930_converted_ieynox.webp'
					alt='Golden Goose Super-Star Collection Banner'
					className='w-full h-full object-cover object-center'
				/>
				<div className='absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center'>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
						className='text-center text-white px-4'
					>
						<h1 className='text-4xl md:text-5xl font-bold mb-4'>SUPER-STAR</h1>
						<p className='text-lg md:text-xl max-w-2xl mx-auto'>
							Культовая коллекция, определившая стиль Golden Goose
						</p>
					</motion.div>
				</div>
			</div>

			<div className='max-w-screen-xl mx-auto px-4 py-12'>
				<div className='mb-16 max-w-3xl mx-auto text-center'>
					<h2 className='text-2xl font-medium mb-6'>
						Легендарная коллекция Super-Star
					</h2>
					<p className='text-gray-700 mb-4'>
						Коллекция Super-Star — визитная карточка бренда Golden Goose.
					</p>
				</div>

				{loading ? (
					<div className='text-center py-8'>
						<p>Загрузка коллекции...</p>
					</div>
				) : superStarProducts.length > 0 ? (
					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
						{superStarProducts.map(product => (
							<div
								key={product.id}
								className='group relative'
								itemScope
								itemType='https://schema.org/Product'
							>
								<div className='aspect-square overflow-hidden bg-gray-100 mb-3'>
									<Link href={`/product/${product.id}`}>
										<div className='relative w-full h-full transition-transform group-hover:scale-105 duration-300'>
											<img
												src={product.images[0]}
												alt={`${product.title} - Golden Goose Super-Star`}
												className='w-full h-full object-cover'
											/>
											{product.isNew && (
												<div className='absolute top-2 left-2 bg-black text-white text-xs px-2 py-1'>
													Новинка
												</div>
											)}
										</div>
									</Link>
									<button
										onClick={() => handleWishlistToggle(product)}
										className='absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors'
										aria-label={
											isInWishlist(product.id)
												? 'Удалить из избранного'
												: 'Добавить в избранное'
										}
									>
										<svg
											xmlns='http://www.w3.org/2000/svg'
											fill={isInWishlist(product.id) ? 'currentColor' : 'none'}
											viewBox='0 0 24 24'
											strokeWidth={1.5}
											stroke='currentColor'
											className={`w-5 h-5 ${
												isInWishlist(product.id)
													? 'text-red-500'
													: 'text-gray-600'
											}`}
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z'
											/>
										</svg>
									</button>
								</div>
								<div>
									<Link
										href={`/product/${product.id}`}
										className='block hover:underline'
									>
										<h2 className='text-sm font-medium text-gray-900'>
											{product.title}
										</h2>
									</Link>
									<div className='flex items-center gap-2'>
										{product.oldPrice && (
											<p className='mt-1 text-sm text-gray-500 line-through'>
												{formatPrice(product.oldPrice)}
											</p>
										)}
										<p className='mt-1 text-sm font-medium text-red-600'>
											{formatPrice(product.price)}
										</p>
									</div>
									<div className='mt-1 flex items-center'>
										<div className='flex text-yellow-400'>
											{[1, 2, 3, 4, 5].map(star => (
												<svg
													key={star}
													xmlns='http://www.w3.org/2000/svg'
													viewBox='0 0 24 24'
													fill='currentColor'
													className='w-4 h-4'
												>
													<path
														fillRule='evenodd'
														d='M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z'
														clipRule='evenodd'
													/>
												</svg>
											))}
										</div>
										<span className='ml-1 text-xs text-gray-500'>
											{generateRating(product.id)}
										</span>
									</div>
									<p className='mt-1 text-sm text-gray-500 capitalize'>
										{product.category === 'men' ? 'Мужские' : 'Женские'}
									</p>
								</div>
								<div className='mt-3'>
									<Link
										href={`/product/${product.id}`}
										className='w-full py-2 px-4 border border-black text-sm text-center inline-block hover:bg-black hover:text-white transition-colors'
									>
										Подробнее
									</Link>
								</div>
							</div>
						))}
					</div>
				) : (
					<div className='text-center py-16'>
						<p className='text-gray-600 mb-6'>Товары временно не доступны</p>
						<Link
							href='/'
							className='inline-block px-6 py-3 bg-black text-white text-sm hover:bg-gray-800 transition-colors'
						>
							Вернуться на главную
						</Link>
					</div>
				)}

				<div className='mt-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
					<div>
						<h2 className='text-2xl font-medium mb-6'>История Super-Star</h2>
						<div className='prose max-w-none'>
							<p>
								Коллекция Super-Star появилась в 2007 году и быстро стала
								символом бренда Golden Goose.
							</p>
							<p>
								Каждая пара Super-Star создается вручную итальянскими мастерами.
							</p>
						</div>
					</div>
					<div className='relative h-[400px] md:h-[500px]'>
						<img
							src='https://res.cloudinary.com/dfnjuixu5/image/upload/v1747062608/IMG_2914_converted_mys192.webp'
							alt='Golden Goose Super-Star History'
							className='w-full h-full object-cover object-center rounded-lg'
						/>
					</div>
				</div>

				<div className='mt-24'>
					<h2 className='text-2xl font-medium mb-12 text-center'>
						Особенности коллекции Super-Star
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
						<div className='text-center p-6 border border-gray-200 rounded-lg'>
							<h3 className='text-lg font-medium mb-2'>Узнаваемый дизайн</h3>
							<p className='text-gray-600'>
								Характерная звезда на боковой части
							</p>
						</div>
						<div className='text-center p-6 border border-gray-200 rounded-lg'>
							<h3 className='text-lg font-medium mb-2'>Ручная работа</h3>
							<p className='text-gray-600'>
								Каждая пара создается вручную итальянскими мастерами
							</p>
						</div>
						<div className='text-center p-6 border border-gray-200 rounded-lg'>
							<h3 className='text-lg font-medium mb-2'>
								Премиальные материалы
							</h3>
							<p className='text-gray-600'>Натуральная кожа и замша</p>
						</div>
					</div>
				</div>
			</div>
		</Layout>
	)
}
