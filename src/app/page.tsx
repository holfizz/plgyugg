'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Snowfall from 'react-snowfall'
import Layout from './components/Layout'
import { useCart } from './context/CartContext'
import { Product, products } from './data/products'

// Мягкие анимации
const fadeInUp = {
	hidden: { opacity: 0, y: 20 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.5 },
	},
}

const scaleIn = {
	hidden: { opacity: 0, scale: 0.95 },
	visible: {
		opacity: 1,
		scale: 1,
		transition: { duration: 0.4 },
	},
}

// Hero секция
const HeroSection = () => {
	return (
		<>
			{/* Главное изображение */}
			<section className='relative h-[70vh] overflow-hidden bg-stone-900'>
				<img
					src='/images/hero.png'
					alt='UGG коллекция'
					className='absolute inset-0 w-full h-full object-cover'
				/>
				<div className='absolute inset-0 bg-black/20'></div>

				<div className='absolute inset-0 flex items-center justify-center z-10'>
					<div className='text-center text-white px-4'>
						<motion.h1
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8 }}
							className='text-4xl md:text-6xl font-normal mb-6 tracking-tight uppercase'
						>
							UGG
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.2 }}
							className='text-sm md:text-base mb-8 max-w-2xl mx-auto font-light tracking-wide uppercase'
						>
							Премиальная обувь из Австралии
						</motion.p>
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.4 }}
							className='flex flex-wrap gap-4 justify-center'
						>
							<Link
								href='/women'
								className='px-8 py-3 bg-white text-black text-xs font-normal uppercase tracking-widest hover:bg-gray-100 transition-colors duration-200'
							>
								Женские
							</Link>
							<Link
								href='/men'
								className='px-8 py-3 bg-transparent text-white border-2 border-white text-xs font-normal uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-200'
							>
								Мужские
							</Link>
						</motion.div>
					</div>
				</div>
			</section>

			{/* Круглые кнопки категорий */}
			<section className='py-16 bg-white'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='grid grid-cols-2 gap-8 max-w-2xl mx-auto'>
						{/* Женские */}
						<Link href='/women' className='group'>
							<motion.div
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.5 }}
								className='flex flex-col items-center'
							>
								<div className='relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden mb-4 border-4 border-stone-200 group-hover:border-black transition-colors duration-300'>
									<img
										src='/images/Women.jpeg'
										alt='Женская коллекция'
										className='absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
									/>
								</div>
								<span className='text-sm md:text-base font-normal uppercase tracking-widest text-black group-hover:opacity-60 transition-opacity'>
									Женские
								</span>
							</motion.div>
						</Link>

						{/* Мужские */}
						<Link href='/men' className='group'>
							<motion.div
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.5, delay: 0.1 }}
								className='flex flex-col items-center'
							>
								<div className='relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden mb-4 border-4 border-stone-200 group-hover:border-black transition-colors duration-300'>
									<img
										src='/images/Men.jpeg'
										alt='Мужская коллекция'
										className='absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
									/>
								</div>
								<span className='text-sm md:text-base font-normal uppercase tracking-widest text-black group-hover:opacity-60 transition-opacity'>
									Мужские
								</span>
							</motion.div>
						</Link>
					</div>
				</div>
			</section>

			{/* Слайдер коллекций */}
			<section className='py-16 bg-stone-50'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className='text-center mb-10'
					>
						<h2 className='text-2xl md:text-3xl font-light mb-3 text-black uppercase tracking-wide'>
							Популярные коллекции
						</h2>
						<p className='text-sm text-gray-600 font-light'>
							Откройте для себя самые востребованные линейки UGG
						</p>
					</motion.div>

					<div className='relative'>
						<div className='overflow-x-auto scrollbar-hide'>
							<div className='flex gap-6 pb-4'>
								{(() => {
									const allCollections = products.map(p => p.collection)
									const collectionCounts = allCollections.reduce(
										(acc, collection) => {
											acc[collection] = (acc[collection] || 0) + 1
											return acc
										},
										{} as Record<string, number>
									)
									const topCollections = Object.entries(collectionCounts)
										.sort((a, b) => b[1] - a[1])
										.slice(0, 8)
										.map(([collection]) => collection)

									return topCollections.map((collection, index) => {
										const collectionProduct = products.find(
											p => p.collection === collection
										)
										const collectionProducts = products.filter(
											p => p.collection === collection
										)
										const womenCount = collectionProducts.filter(
											p => p.category === 'women'
										).length
										const menCount = collectionProducts.filter(
											p => p.category === 'men'
										).length

										return (
											<motion.div
												key={collection}
												initial={{ opacity: 0, y: 20 }}
												animate={{ opacity: 1, y: 0 }}
												transition={{ duration: 0.5, delay: index * 0.1 }}
												className='flex-shrink-0 w-64'
											>
												<Link
													href={`/collections?collection=${encodeURIComponent(
														collection
													)}`}
													className='group block'
												>
													<div className='relative aspect-square bg-white rounded-lg overflow-hidden mb-4 shadow-sm group-hover:shadow-md transition-shadow'>
														{collectionProduct && (
															<img
																src={collectionProduct.images[0]}
																alt={collection}
																className='absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-300'
															/>
														)}
													</div>
													<h3 className='text-base font-medium text-center mb-2 group-hover:text-gray-600 transition-colors'>
														{collection}
													</h3>
													<div className='flex justify-center gap-4 text-xs text-gray-500'>
														{womenCount > 0 && (
															<span>Женские: {womenCount}</span>
														)}
														{menCount > 0 && <span>Мужские: {menCount}</span>}
													</div>
												</Link>
											</motion.div>
										)
									})
								})()}
							</div>
						</div>
						<div className='absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-stone-50 via-stone-50/80 to-transparent pointer-events-none z-10'></div>
					</div>
				</div>
			</section>
		</>
	)
}

const Home = () => {
	const { addToWishlist, isInWishlist, removeFromWishlist } = useCart()
	const featuredProducts = products.slice(0, 8)

	const handleWishlistToggle = (product: Product) => {
		if (isInWishlist(product.id)) {
			removeFromWishlist(product.id)
		} else {
			addToWishlist(product)
		}
	}

	return (
		<Layout>
			<Snowfall
				color='#ffffff'
				snowflakeCount={100}
				radius={[0.5, 2]}
				speed={[0.5, 1.5]}
				wind={[-0.5, 1]}
				style={{
					position: 'fixed',
					width: '100vw',
					height: '100vh',
					zIndex: 9999,
					pointerEvents: 'none',
				}}
			/>
			<div className='main-content'>
				<HeroSection />

				<section id='catalog' className='py-20 bg-white'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<motion.div
							initial='hidden'
							whileInView='visible'
							viewport={{ once: true }}
							variants={fadeInUp}
							className='text-center mb-12'
						>
							<h2 className='text-2xl md:text-3xl font-light mb-4 text-black uppercase tracking-wide'>
								Популярные модели
							</h2>
							<p className='text-sm text-gray-600 max-w-2xl mx-auto font-light'>
								Самая востребованная обувь UGG с непревзойденным комфортом
							</p>
						</motion.div>

						<motion.div
							initial='hidden'
							whileInView='visible'
							viewport={{ once: true }}
							variants={{
								visible: {
									transition: {
										staggerChildren: 0.05,
									},
								},
							}}
							className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6'
						>
							{featuredProducts.map(product => (
								<motion.div
									key={product.id}
									variants={scaleIn}
									className='group h-full'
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
													<span className='text-xs text-stone-500 uppercase tracking-wider'>
														{product.category === 'women'
															? 'Женские'
															: product.category === 'men'
															? 'Мужские'
															: 'Детские'}
													</span>
												</div>
											</div>
										</div>
									</Link>
								</motion.div>
							))}
						</motion.div>

						<motion.div
							initial='hidden'
							whileInView='visible'
							viewport={{ once: true }}
							variants={fadeInUp}
							className='text-center mt-12'
						>
							<Link
								href='/collections'
								className='inline-block px-8 py-3 bg-black text-white text-xs font-normal uppercase tracking-widest hover:bg-gray-800 transition-colors duration-200'
							>
								Смотреть всю коллекцию
							</Link>
						</motion.div>
					</div>
				</section>
			</div>
		</Layout>
	)
}

export default Home
