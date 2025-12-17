'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import Layout from '../components/Layout'
import { useCart } from '../context/CartContext'
import { categoriesMen, getProductCategoriesMen } from '../data/categoriesMen'
import { Product, products } from '../data/products'

const fadeIn = {
	hidden: { opacity: 0, y: 20 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.4 },
	},
}

export default function MenPage() {
	const { addToWishlist, isInWishlist, removeFromWishlist } = useCart()

	const menProducts = useMemo(
		() => products.filter((p: Product) => p.category === 'men'),
		[]
	)

	const [activeCategory, setActiveCategory] = useState<string | null>(null)
	const [filteredProducts, setFilteredProducts] =
		useState<Product[]>(menProducts)

	const categoryCounts = useMemo(() => {
		return categoriesMen.reduce((acc, category) => {
			if (category.id === 'all') {
				acc[category.id] = menProducts.length
			} else {
				acc[category.id] = menProducts.filter((p: Product) =>
					getProductCategoriesMen(p.title).includes(category.id)
				).length
			}
			return acc
		}, {} as Record<string, number>)
	}, [menProducts])

	useEffect(() => {
		let result = [...menProducts]

		if (activeCategory && activeCategory !== 'all') {
			result = result.filter(product =>
				getProductCategoriesMen(product.title).includes(activeCategory)
			)
		}

		setFilteredProducts(result)
	}, [activeCategory, menProducts])

	const handleWishlistToggle = (product: Product) => {
		if (isInWishlist(product.id)) {
			removeFromWishlist(product.id)
		} else {
			addToWishlist(product)
		}
	}

	return (
		<Layout>
			<div className='min-h-screen bg-white'>
				<section className='py-12 bg-white border-b border-gray-100'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<motion.div
							initial='hidden'
							animate='visible'
							variants={fadeIn}
							className='text-center'
						>
							<h1 className='text-2xl md:text-3xl font-light mb-3 text-black uppercase tracking-wide'>
								Мужская коллекция
							</h1>
							<p className='text-xs text-gray-600 max-w-2xl mx-auto font-light uppercase tracking-wider'>
								Стильные модели UGG для современных мужчин
							</p>
						</motion.div>
					</div>
				</section>

				<div className='border-b border-gray-100 bg-white'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
						<div className='flex items-center justify-between mb-6'>
							<h2 className='text-sm font-medium uppercase tracking-wider'>
								Категории
							</h2>
							{activeCategory && (
								<button
									onClick={() => setActiveCategory(null)}
									className='text-xs uppercase tracking-wider text-gray-600 hover:text-black transition-colors underline'
								>
									Сбросить
								</button>
							)}
						</div>
						<div className='grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4'>
							{categoriesMen.map(category => {
								const count = categoryCounts[category.id] || 0

								if (count === 0 && category.id !== 'all') return null

								return (
									<button
										key={category.id}
										onClick={() => {
											setActiveCategory(
												activeCategory === category.id ? null : category.id
											)
											setTimeout(() => {
												const catalogSection =
													document.getElementById('catalog-section')
												if (catalogSection) {
													const yOffset = -100
													const y =
														catalogSection.getBoundingClientRect().top +
														window.pageYOffset +
														yOffset
													window.scrollTo({ top: y, behavior: 'smooth' })
												}
											}, 100)
										}}
										className={`group ${
											activeCategory === category.id
												? 'opacity-100'
												: 'opacity-80 hover:opacity-100'
										} transition-opacity`}
									>
										<div
											className={`relative w-full aspect-square rounded-lg overflow-hidden mb-2 transition-all shadow-sm ${
												category.id === 'all' ? 'bg-gray-200' : 'bg-white'
											} ${
												activeCategory === category.id
													? 'ring-2 ring-black shadow-md'
													: 'ring-1 ring-gray-200 group-hover:ring-gray-400 group-hover:shadow-md'
											}`}
										>
											{category.id === 'all' ? (
												<div className='w-full h-full flex items-center justify-center'>
													<svg
														xmlns='http://www.w3.org/2000/svg'
														fill='none'
														viewBox='0 0 24 24'
														strokeWidth={1.5}
														stroke='currentColor'
														className='w-16 h-16 text-gray-500'
													>
														<path
															strokeLinecap='round'
															strokeLinejoin='round'
															d='M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z'
														/>
													</svg>
												</div>
											) : (
												<img
													src={category.image}
													alt={category.name}
													className='absolute inset-0 w-full h-full object-cover'
												/>
											)}
										</div>
										<p className='text-xs text-center font-medium uppercase tracking-wide mb-1'>
											{category.name}
										</p>
										{count > 0 && (
											<p className='text-xs text-center text-gray-500'>
												{count} {count === 1 ? 'товар' : 'товаров'}
											</p>
										)}
									</button>
								)
							})}
						</div>
					</div>
				</div>

				<section id='catalog-section' className='py-16'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6'>
							{filteredProducts.map((product, index) => (
								<motion.div
									key={product.id}
									initial='hidden'
									whileInView='visible'
									viewport={{ once: true }}
									variants={fadeIn}
									transition={{ delay: index * 0.05 }}
									className='h-full'
								>
									<Link
										href={`/product/${product.id}`}
										className='block h-full'
									>
										<div className='product-card'>
											<div className='relative aspect-square overflow-hidden bg-stone-50'>
												<img
													src={product.images[0]}
													alt={product.title}
													className='absolute inset-0 w-full h-full object-contain p-4'
												/>
												{product.isNew && (
													<div className='absolute top-4 right-4 bg-stone-900 text-white text-xs font-medium px-3 py-1.5 tracking-wide'>
														NEW
													</div>
												)}
												<button
													onClick={e => {
														e.preventDefault()
														handleWishlistToggle(product)
													}}
													className='absolute bottom-4 right-4 bg-white p-2 shadow-sm transition-opacity duration-200 hover:opacity-80'
													aria-label={
														isInWishlist(product.id)
															? 'Удалить из избранного'
															: 'Добавить в избранное'
													}
												>
													<svg
														xmlns='http://www.w3.org/2000/svg'
														fill={
															isInWishlist(product.id) ? 'currentColor' : 'none'
														}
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
											<div className='product-info'>
												<h3 className='product-title line-clamp-2'>
													{product.title}
												</h3>
												<div className='flex items-baseline justify-between mt-auto'>
													<span className='product-price'>
														{product.price.toLocaleString()} ₽
													</span>
												</div>
											</div>
										</div>
									</Link>
								</motion.div>
							))}
						</div>
					</div>
				</section>
			</div>
		</Layout>
	)
}
