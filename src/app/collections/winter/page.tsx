'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Layout from '../../components/Layout'
import { useCart } from '../../context/CartContext'
import { Product, products } from '../../data/products'

const fadeIn = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function WinterPage() {
	const { addToWishlist, isInWishlist, removeFromWishlist } = useCart()
	const winterProducts = products.filter(p => p.id.includes('winter'))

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
								Зимняя коллекция
							</h1>
							<p className='text-xs text-gray-600 max-w-2xl mx-auto font-light uppercase tracking-wider'>
								Роскошные модели Golden Goose с натуральным мехом
							</p>
						</motion.div>
					</div>
				</section>

				<section className='py-16'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6'>
							{winterProducts.map((product, index) => (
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
											<div className='relative aspect-[3/4] overflow-hidden bg-stone-50'>
												<img
													src={product.images[0]}
													alt={product.title}
													className='absolute inset-0 w-full h-full object-cover'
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
