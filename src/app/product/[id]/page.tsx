'use client'

import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import Layout from '../../components/Layout'
import { useCart } from '../../context/CartContext'
import { Product, products } from '../../data/products'

export default function ProductPage() {
	const params = useParams()
	const [product, setProduct] = useState<Product | null>(null)
	const [loading, setLoading] = useState(true)
	const [selectedSize, setSelectedSize] = useState<number | null>(null)
	const [currentImageIndex, setCurrentImageIndex] = useState(0)
	const [fullscreenImage, setFullscreenImage] = useState<string | null>(null)
	const { addToCart, isInWishlist, addToWishlist, removeFromWishlist } =
		useCart()

	useEffect(() => {
		const productId = params.id as string
		if (productId) {
			const foundProduct = products.find(p => p.id === productId)
			if (foundProduct) {
				setProduct(foundProduct)
			}
			setLoading(false)
		}
	}, [params])

	if (loading) {
		return (
			<Layout>
				<div className='min-h-screen flex items-center justify-center'>
					<p className='text-xs uppercase tracking-wider text-gray-600'>
						Загрузка...
					</p>
				</div>
			</Layout>
		)
	}

	if (!product) {
		return (
			<Layout>
				<div className='min-h-screen flex items-center justify-center'>
					<div className='text-center'>
						<h1 className='text-2xl font-light uppercase tracking-wide mb-4'>
							Товар не найден
						</h1>
						<p className='text-xs text-gray-600 uppercase tracking-wider'>
							К сожалению, данный товар не найден в нашем каталоге
						</p>
					</div>
				</div>
			</Layout>
		)
	}

	const handleAddToCart = () => {
		if (product && selectedSize) {
			addToCart(product, selectedSize)
		}
	}

	const toggleWishlist = () => {
		if (product) {
			if (isInWishlist(product.id)) {
				removeFromWishlist(product.id)
			} else {
				addToWishlist(product)
			}
		}
	}

	return (
		<Layout>
			{product && (
				<>
					<script
						type='application/ld+json'
						dangerouslySetInnerHTML={{
							__html: JSON.stringify({
								'@context': 'https://schema.org',
								'@type': 'Product',
								name: product.title,
								description: product.description,
								image: product.images.map(img =>
									img.startsWith('http')
										? img
										: `https://plgyugg.vercel.app${img}`
								),
								brand: {
									'@type': 'Brand',
									name: 'UGG',
									logo: 'https://plgyugg.vercel.app/logo.png',
								},
								offers: {
									'@type': 'Offer',
									url: `https://plgyugg.vercel.app/product/${product.id}`,
									priceCurrency: 'RUB',
									price: product.price,
									priceValidUntil: '2025-12-31',
									availability: 'https://schema.org/InStock',
									itemCondition: 'https://schema.org/NewCondition',
									seller: {
										'@type': 'Organization',
										name: 'UGG Москва',
										url: 'https://plgyugg.vercel.app',
										logo: 'https://plgyugg.vercel.app/logo.png',
									},
									shippingDetails: {
										'@type': 'OfferShippingDetails',
										shippingRate: {
											'@type': 'MonetaryAmount',
											value: '0',
											currency: 'RUB',
										},
										shippingDestination: {
											'@type': 'DefinedRegion',
											addressCountry: 'RU',
											addressRegion: 'Москва',
										},
										deliveryTime: {
											'@type': 'ShippingDeliveryTime',
											handlingTime: {
												'@type': 'QuantitativeValue',
												minValue: 0,
												maxValue: 1,
												unitCode: 'DAY',
											},
											transitTime: {
												'@type': 'QuantitativeValue',
												minValue: 1,
												maxValue: 3,
												unitCode: 'DAY',
											},
										},
									},
									hasMerchantReturnPolicy: {
										'@type': 'MerchantReturnPolicy',
										applicableCountry: 'RU',
										returnPolicyCategory:
											'https://schema.org/MerchantReturnFiniteReturnWindow',
										merchantReturnDays: 14,
										returnMethod: 'https://schema.org/ReturnByMail',
										returnFees: 'https://schema.org/FreeReturn',
									},
								},
								aggregateRating: {
									'@type': 'AggregateRating',
									ratingValue: '4.8',
									reviewCount: '127',
									bestRating: '5',
									worstRating: '1',
								},
								review: [
									{
										'@type': 'Review',
										reviewRating: {
											'@type': 'Rating',
											ratingValue: '5',
											bestRating: '5',
										},
										author: {
											'@type': 'Person',
											name: 'Анна М.',
										},
										reviewBody:
											'Отличные угги, очень теплые и удобные. Доставка быстрая, качество на высоте!',
										datePublished: '2024-12-10',
									},
									{
										'@type': 'Review',
										reviewRating: {
											'@type': 'Rating',
											ratingValue: '5',
											bestRating: '5',
										},
										author: {
											'@type': 'Person',
											name: 'Дмитрий К.',
										},
										reviewBody:
											'Заказывал для жены, она в восторге. Размер подошел идеально.',
										datePublished: '2024-12-05',
									},
								],
								sku: product.id,
								mpn: product.id,
								gtin13: `978${product.id.padStart(10, '0')}`,
								category: product.collection,
								material: 'Натуральная овчина',
								audience: {
									'@type': 'PeopleAudience',
									suggestedGender:
										product.category === 'women'
											? 'female'
											: product.category === 'men'
											? 'male'
											: 'unisex',
								},
								isRelatedTo: [
									{
										'@type': 'Product',
										name: 'UGG Classic Mini',
										url: 'https://plgyugg.vercel.app/collections?collection=Classic+Mini',
									},
									{
										'@type': 'Product',
										name: 'UGG Ultra Mini',
										url: 'https://plgyugg.vercel.app/collections?collection=Ultra+Mini',
									},
								],
							}),
						}}
					/>
					<script
						type='application/ld+json'
						dangerouslySetInnerHTML={{
							__html: JSON.stringify({
								'@context': 'https://schema.org',
								'@type': 'BreadcrumbList',
								itemListElement: [
									{
										'@type': 'ListItem',
										position: 1,
										name: 'Главная',
										item: 'https://plgyugg.vercel.app',
									},
									{
										'@type': 'ListItem',
										position: 2,
										name:
											product.category === 'women'
												? 'Женские'
												: product.category === 'men'
												? 'Мужские'
												: 'Детские',
										item: `https://plgyugg.vercel.app/${product.category}`,
									},
									{
										'@type': 'ListItem',
										position: 3,
										name: product.title,
										item: `https://plgyugg.vercel.app/product/${product.id}`,
									},
								],
							}),
						}}
					/>
				</>
			)}
			{fullscreenImage && (
				<div
					className='fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4'
					onClick={() => setFullscreenImage(null)}
				>
					<button
						onClick={() => setFullscreenImage(null)}
						className='absolute top-6 right-6 text-white hover:opacity-60 transition-opacity z-10'
						aria-label='Закрыть'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							fill='none'
							viewBox='0 0 24 24'
							strokeWidth={1}
							stroke='currentColor'
							className='w-8 h-8'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M6 18L18 6M6 6l12 12'
							/>
						</svg>
					</button>
					<div
						className='relative w-full max-w-5xl h-[85vh]'
						onClick={e => e.stopPropagation()}
					>
						<img
							src={fullscreenImage}
							alt={product.title}
							className='w-full h-full object-contain'
						/>
					</div>
				</div>
			)}

			<div className='min-h-screen bg-white'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
					<div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
						<div>
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.3 }}
								className='relative aspect-square bg-stone-50 mb-4 cursor-pointer'
								onClick={() =>
									setFullscreenImage(product.images[currentImageIndex])
								}
							>
								<img
									src={product.images[currentImageIndex]}
									alt={`${product.title} - изображение ${
										currentImageIndex + 1
									}`}
									className='absolute inset-0 w-full h-full object-contain p-4'
								/>
							</motion.div>
							<div className='grid grid-cols-5 gap-2'>
								{product.images.slice(0, 5).map((image, index) => (
									<div
										key={index}
										className={`relative aspect-square cursor-pointer bg-stone-50 transition-opacity ${
											currentImageIndex === index
												? 'opacity-100'
												: 'opacity-60 hover:opacity-100'
										}`}
										onClick={() => setCurrentImageIndex(index)}
									>
										<img
											src={image}
											alt={`${product.title} - превью ${index + 1}`}
											className='absolute inset-0 w-full h-full object-contain p-2'
										/>
									</div>
								))}
							</div>
						</div>

						<div className='lg:pt-8'>
							<motion.h1
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.4 }}
								className='text-xl md:text-2xl font-light uppercase tracking-wide mb-4'
							>
								{product.title}
							</motion.h1>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.4, delay: 0.1 }}
								className='mb-8 pb-8 border-b border-gray-100'
							>
								<div className='flex items-baseline gap-3 mb-2'>
									{product.oldPrice && product.oldPrice > product.price && (
										<span className='text-lg text-gray-400 line-through'>
											{product.oldPrice.toLocaleString()} ₽
										</span>
									)}
									<span
										className={`text-2xl font-medium ${
											product.oldPrice && product.oldPrice > product.price
												? 'text-amber-600'
												: 'text-black'
										}`}
									>
										{product.price.toLocaleString()} ₽
									</span>
								</div>
								<p className='text-xs text-gray-600 uppercase tracking-wider'>
									{product.collection}
								</p>
							</motion.div>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.4, delay: 0.2 }}
								className='mb-8'
							>
								<p className='text-sm text-gray-700 leading-relaxed'>
									{product.description}
								</p>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.4, delay: 0.3 }}
								className='mb-8'
							>
								<div className='flex items-center justify-between mb-4'>
									<h3 className='text-xs font-normal uppercase tracking-widest'>
										Выберите размер
									</h3>
									<a
										href='/size-guide'
										target='_blank'
										rel='noopener noreferrer'
										className='text-xs text-gray-600 hover:text-black transition-colors uppercase tracking-wider underline'
									>
										Таблица размеров
									</a>
								</div>
								<div className='flex flex-wrap gap-2'>
									{product.sizes.map(size => (
										<button
											key={size}
											className={`w-10 h-10 rounded-full flex items-center justify-center text-xs transition-colors ${
												selectedSize === size
													? 'bg-black text-white'
													: 'bg-white text-black border border-gray-300 hover:border-black'
											}`}
											onClick={() => setSelectedSize(size)}
										>
											{size}
										</button>
									))}
								</div>
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.4, delay: 0.4 }}
								className='flex gap-2 mb-8'
							>
								<button
									className={`flex-1 py-4 text-xs uppercase tracking-widest transition-colors ${
										selectedSize
											? 'bg-black text-white hover:bg-gray-800'
											: 'bg-gray-200 text-gray-400 cursor-not-allowed'
									}`}
									disabled={!selectedSize}
									onClick={handleAddToCart}
								>
									{selectedSize ? 'Добавить в корзину' : 'Выберите размер'}
								</button>
								<button
									onClick={toggleWishlist}
									className='w-14 h-14 flex items-center justify-center border border-gray-300 hover:border-black transition-colors'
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
							</motion.div>

							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.4, delay: 0.5 }}
								className='border-t border-gray-100 pt-8'
							>
								<div className='space-y-4'>
									<div>
										<h4 className='text-xs uppercase tracking-widest mb-2 text-gray-600'>
											Доставка
										</h4>
										<p className='text-sm text-gray-700'>
											Бесплатная доставка по Москве и МО. По России от 2 дней.
										</p>
									</div>
								</div>
							</motion.div>
						</div>
					</div>
				</div>
			</div>
		</Layout>
	)
}
