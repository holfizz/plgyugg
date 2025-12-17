'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { useCart } from '../context/CartContext'
import { Product, products } from '../data/products'

export default function CollectionsPage() {
	const { addToWishlist, isInWishlist, removeFromWishlist } = useCart()
	const [activeCategory, setActiveCategory] = useState<string | null>(null)
	const [activeCollection, setActiveCollection] = useState<string | null>(null)
	const [searchTerm, setSearchTerm] = useState('')
	const [filteredProducts, setFilteredProducts] = useState<Product[]>(products)
	const [sortBy, setSortBy] = useState<string>('default')

	useEffect(() => {
		const params = new URLSearchParams(window.location.search)
		const collectionParam = params.get('collection')
		if (collectionParam) {
			setActiveCollection(collectionParam)
		}
	}, [])

	const allCollections = products.map(product => product.collection)
	const collectionCounts = allCollections.reduce((acc, collection) => {
		acc[collection] = (acc[collection] || 0) + 1
		return acc
	}, {} as Record<string, number>)

	const collections = Object.entries(collectionCounts)
		.sort((a, b) => b[1] - a[1])
		.slice(0, 10)
		.map(([collection]) => collection)

	useEffect(() => {
		let result = [...products]

		if (activeCategory) {
			result = result.filter(product => product.category === activeCategory)
		}

		if (activeCollection) {
			result = result.filter(product => product.collection === activeCollection)
		}

		if (searchTerm) {
			const searchLower = searchTerm.toLowerCase()
			result = result.filter(
				product =>
					product.title.toLowerCase().includes(searchLower) ||
					product.description.toLowerCase().includes(searchLower) ||
					product.collection.toLowerCase().includes(searchLower)
			)
		}

		switch (sortBy) {
			case 'price-asc':
				result.sort((a, b) => a.price - b.price)
				break
			case 'price-desc':
				result.sort((a, b) => b.price - a.price)
				break
			case 'newest':
				result = result
					.filter(product => product.isNew)
					.concat(result.filter(product => !product.isNew))
				break
			case 'bestseller':
				result = result
					.filter(product => product.isBestseller)
					.concat(result.filter(product => !product.isBestseller))
				break
			default:
				break
		}

		setFilteredProducts(result)
	}, [activeCategory, activeCollection, searchTerm, sortBy])

	const handleWishlistToggle = (product: Product) => {
		if (isInWishlist(product.id)) {
			removeFromWishlist(product.id)
		} else {
			addToWishlist(product)
		}
	}

	const resetFilters = () => {
		setActiveCategory(null)
		setActiveCollection(null)
		setSearchTerm('')
		setSortBy('default')
	}

	return (
		<Layout>
			<div className='min-h-screen bg-white'>
				<section className='py-12 bg-white border-b border-gray-100'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<div className='text-center'>
							<h1 className='text-2xl md:text-3xl font-light mb-3 text-black uppercase tracking-wide'>
								Все коллекции
							</h1>
							<p className='text-xs text-gray-600 max-w-2xl mx-auto font-light uppercase tracking-wider'>
								Полный каталог UGG
							</p>
						</div>
					</div>
				</section>

				<div className='border-b border-gray-100'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
						<div className='flex flex-col md:flex-row gap-4 md:items-center justify-between'>
							<div className='flex-1 max-w-md'>
								<div className='relative'>
									<input
										type='text'
										placeholder='ПОИСК'
										value={searchTerm}
										onChange={e => setSearchTerm(e.target.value)}
										className='w-full py-2 px-4 border border-gray-300 text-xs uppercase tracking-wider focus:outline-none focus:border-black transition-colors'
									/>
									<svg
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='currentColor'
										className='w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z'
										/>
									</svg>
								</div>
							</div>

							<div className='w-full md:w-auto'>
								<select
									value={sortBy}
									onChange={e => setSortBy(e.target.value)}
									className='w-full py-2 px-4 border border-gray-300 text-xs uppercase tracking-wider focus:outline-none focus:border-black bg-white transition-colors'
								>
									<option value='default'>По умолчанию</option>
									<option value='price-asc'>Цена: низкая - высокая</option>
									<option value='price-desc'>Цена: высокая - низкая</option>
									<option value='newest'>Новинки</option>
									<option value='bestseller'>Хиты продаж</option>
								</select>
							</div>

							{(activeCategory ||
								activeCollection ||
								searchTerm ||
								sortBy !== 'default') && (
								<button
									onClick={resetFilters}
									className='py-2 px-4 text-xs uppercase tracking-wider text-gray-600 hover:text-black transition-colors'
								>
									Сбросить
								</button>
							)}
						</div>

						<div className='mt-6 space-y-4'>
							<div>
								<p className='text-xs text-gray-500 uppercase tracking-wider mb-2'>
									Категория:
								</p>
								<div className='flex flex-wrap gap-2'>
									<button
										onClick={() => setActiveCategory(null)}
										className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
											activeCategory === null
												? 'bg-black text-white'
												: 'bg-white text-black border border-gray-300 hover:border-black'
										}`}
									>
										Все
									</button>
									<button
										onClick={() => setActiveCategory('women')}
										className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
											activeCategory === 'women'
												? 'bg-black text-white'
												: 'bg-white text-black border border-gray-300 hover:border-black'
										}`}
									>
										Женские
									</button>
									<button
										onClick={() => setActiveCategory('men')}
										className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
											activeCategory === 'men'
												? 'bg-black text-white'
												: 'bg-white text-black border border-gray-300 hover:border-black'
										}`}
									>
										Мужские
									</button>
								</div>
							</div>

							<div>
								<p className='text-xs text-gray-500 uppercase tracking-wider mb-4'>
									Популярные коллекции:
								</p>
								<div className='relative'>
									<div className='overflow-x-auto px-4 scrollbar-hide'>
										<div className='flex gap-4 py-2'>
											<button
												onClick={() => setActiveCollection(null)}
												className={`flex-shrink-0 group ${
													activeCollection === null
														? 'opacity-100'
														: 'opacity-60'
												}`}
											>
												<div
													className={`w-20 h-20 bg-white rounded-lg flex items-center justify-center mb-2 transition-all ${
														activeCollection === null
															? 'ring-2 ring-black'
															: 'ring-1 ring-gray-200 group-hover:ring-gray-400'
													}`}
												>
													<svg
														xmlns='http://www.w3.org/2000/svg'
														fill='none'
														viewBox='0 0 24 24'
														strokeWidth={1.5}
														stroke='currentColor'
														className='w-6 h-6 text-gray-400'
													>
														<path
															strokeLinecap='round'
															strokeLinejoin='round'
															d='M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z'
														/>
													</svg>
												</div>
												<p className='text-xs text-center font-medium'>Все</p>
											</button>
											{collections.map(collection => {
												const collectionProduct = products.find(
													p => p.collection === collection
												)
												return (
													<button
														key={collection}
														onClick={() =>
															setActiveCollection(
																activeCollection === collection
																	? null
																	: collection
															)
														}
														className={`flex-shrink-0 group ${
															activeCollection === collection
																? 'opacity-100'
																: 'opacity-60'
														}`}
													>
														<div
															className={`w-20 h-20 bg-white rounded-lg overflow-hidden mb-2 transition-all ${
																activeCollection === collection
																	? 'ring-2 ring-black'
																	: 'ring-1 ring-gray-200 group-hover:ring-gray-400'
															}`}
														>
															{collectionProduct && (
																<img
																	src={collectionProduct.images[0]}
																	alt={collection}
																	className='w-full h-full object-contain p-2'
																/>
															)}
														</div>
														<p className='text-xs text-center font-medium line-clamp-2 px-1 max-w-[80px]'>
															{collection}
														</p>
													</button>
												)
											})}
										</div>
									</div>
									<div className='absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white via-white/80 to-transparent pointer-events-none z-10'></div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<section className='py-16'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						{filteredProducts.length > 0 ? (
							<div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6'>
								{filteredProducts.map(product => (
									<div key={product.id} className='group h-full'>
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
													{product.isBestseller && (
														<div className='absolute top-4 left-4 bg-white text-black text-xs font-medium px-3 py-1.5 tracking-wide border border-black'>
															BESTSELLER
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
																isInWishlist(product.id)
																	? 'currentColor'
																	: 'none'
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
														{product.oldPrice && (
															<span className='text-xs text-gray-400 line-through'>
																{product.oldPrice.toLocaleString()} ₽
															</span>
														)}
													</div>
												</div>
											</div>
										</Link>
									</div>
								))}
							</div>
						) : (
							<div className='text-center py-20'>
								<p className='text-sm text-gray-600 mb-6 uppercase tracking-wider'>
									Товары не найдены
								</p>
								<button
									onClick={resetFilters}
									className='inline-block px-8 py-3 bg-black text-white text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors duration-200'
								>
									Сбросить фильтры
								</button>
							</div>
						)}
					</div>
				</section>
			</div>
		</Layout>
	)
}
