'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import Layout from '../../components/Layout'
import ProductCard from '../../components/ProductCard'
import { products } from '../../data/products'

// Компонент для отображения контента с параметрами поиска
const NewCollectionContent = () => {
	const searchParams = useSearchParams()
	const gender = searchParams.get('gender') || 'all'

	// Фильтруем товары по полу (если указан)
	const filteredProducts = products.filter(product => {
		if (gender === 'all') return true
		if (gender === 'women') return product.category === 'women'
		if (gender === 'men') return product.category === 'men'
		if (gender === 'kids') return product.category === 'kids'
		return true
	})

	// Определяем заголовок и описание в зависимости от фильтра
	const getPageInfo = () => {
		switch (gender) {
			case 'women':
				return {
					title: 'Новинки для женщин',
					description: 'Последние поступления женских моделей Golden Goose',
					breadcrumb: 'Женские новинки',
				}
			case 'men':
				return {
					title: 'Новинки для мужчин',
					description: 'Последние поступления мужских моделей Golden Goose',
					breadcrumb: 'Мужские новинки',
				}

			default:
				return {
					title: 'Новинки Golden Goose',
					description: 'Все последние поступления коллекций Golden Goose',
					breadcrumb: 'Все новинки',
				}
		}
	}

	const pageInfo = getPageInfo()

	const fadeInUp = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.6 },
		},
	}

	const staggerContainer = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
			},
		},
	}

	return (
		<div className='min-h-screen bg-white'>
			{/* Hero секция */}
			<section className='relative py-20 bg-gradient-to-b from-gray-50 to-white'>
				<div className='max-w-7xl mx-auto px-4'>
					<motion.div
						initial='hidden'
						animate='visible'
						variants={fadeInUp}
						className='text-center'
					>
						{/* Breadcrumb */}
						<nav className='mb-8'>
							<ol className='flex justify-center items-center space-x-2 text-sm text-gray-500'>
								<li>
									<Link href='/' className='hover:text-black transition-colors'>
										Главная
									</Link>
								</li>
								<li>/</li>
								<li>
									<Link
										href='/collections'
										className='hover:text-black transition-colors'
									>
										Коллекции
									</Link>
								</li>
								<li>/</li>
								<li className='text-black font-medium'>
									{pageInfo.breadcrumb}
								</li>
							</ol>
						</nav>

						<h1 className='text-4xl md:text-5xl font-light tracking-wide mb-6'>
							{pageInfo.title}
						</h1>
						<p className='text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8'>
							{pageInfo.description}
						</p>

						{/* Фильтры по полу */}
						<div className='flex justify-center space-x-4 mb-8'>
							<Link
								href='/collections/new'
								className={`px-6 py-2 text-sm tracking-wide transition-all ${
									gender === 'all'
										? 'bg-black text-white'
										: 'text-gray-600 hover:text-black border border-gray-300 hover:border-black'
								}`}
							>
								Все
							</Link>
							<Link
								href='/collections/new?gender=women'
								className={`px-6 py-2 text-sm tracking-wide transition-all ${
									gender === 'women'
										? 'bg-black text-white'
										: 'text-gray-600 hover:text-black border border-gray-300 hover:border-black'
								}`}
							>
								Женские
							</Link>
							<Link
								href='/collections/new?gender=men'
								className={`px-6 py-2 text-sm tracking-wide transition-all ${
									gender === 'men'
										? 'bg-black text-white'
										: 'text-gray-600 hover:text-black border border-gray-300 hover:border-black'
								}`}
							>
								Мужские
							</Link>
							<Link
								href='/collections/new?gender=kids'
								className={`px-6 py-2 text-sm tracking-wide transition-all ${
									gender === 'kids'
										? 'bg-black text-white'
										: 'text-gray-600 hover:text-black border border-gray-300 hover:border-black'
								}`}
							>
								Детские
							</Link>
						</div>

						<div className='text-sm text-gray-500'>
							{filteredProducts.length}{' '}
							{filteredProducts.length === 1
								? 'товар'
								: filteredProducts.length < 5
								? 'товара'
								: 'товаров'}
						</div>
					</motion.div>
				</div>
			</section>

			{/* Товары */}
			<section className='py-16'>
				<div className='max-w-7xl mx-auto px-4'>
					{filteredProducts.length === 0 ? (
						<motion.div
							initial='hidden'
							animate='visible'
							variants={fadeInUp}
							className='text-center py-20'
						>
							<h2 className='text-2xl font-light mb-4 text-gray-800'>
								Товары временно недоступны
							</h2>
							<p className='text-gray-600 mb-8'>
								Новинки в этой категории скоро появятся. Следите за
								обновлениями!
							</p>
							<Link
								href='/collections'
								className='inline-block bg-black text-white py-3 px-8 text-sm tracking-wide hover:bg-gray-800 transition-colors'
							>
								Смотреть все коллекции
							</Link>
						</motion.div>
					) : (
						<motion.div
							initial='hidden'
							animate='visible'
							variants={staggerContainer}
							className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'
						>
							{filteredProducts.map(product => (
								<motion.div key={product.id} variants={fadeInUp}>
									<ProductCard
										id={product.id}
										title={product.title}
										price={product.price}
										oldPrice={product.oldPrice}
										images={product.images}
										category={product.category}
									/>
								</motion.div>
							))}
						</motion.div>
					)}
				</div>
			</section>

			{/* SEO информация */}
			<section className='py-16 bg-gray-50'>
				<div className='max-w-4xl mx-auto px-4'>
					<motion.div
						initial='hidden'
						whileInView='visible'
						viewport={{ once: true }}
						variants={fadeInUp}
						className='text-center'
					>
						<h2 className='text-3xl font-light mb-8 tracking-wide'>
							О новинках Golden Goose
						</h2>
						<div className='prose max-w-3xl mx-auto text-gray-600 leading-relaxed space-y-6'>
							<p>
								Новые поступления Golden Goose представляют последние тенденции
								в мире премиальной обуви. Каждая новинка отражает инновационный
								подход бренда к дизайну, сочетая традиционное итальянское
								мастерство с современными технологиями.
							</p>
							<p>
								В коллекции новинок вы найдете как классические модели в новых
								цветовых решениях, так и совершенно новые силуэты, созданные
								специально для современного городского стиля жизни. Все модели
								изготавливаются вручную из премиальных материалов.
							</p>
							{gender === 'women' && (
								<p>
									<strong>Женские новинки Golden Goose</strong> отличаются
									особой элегантностью и утонченностью. Новые модели
									представлены в широкой палитре цветов и с уникальными
									декоративными элементами, которые делают каждую пару
									неповторимой.
								</p>
							)}
							{gender === 'men' && (
								<p>
									<strong>Мужские новинки Golden Goose</strong> сочетают в себе
									брутальность и изысканность. Новые модели созданы для мужчин,
									которые ценят качество, комфорт и уникальный стиль в каждой
									детали.
								</p>
							)}
						</div>
					</motion.div>
				</div>
			</section>
		</div>
	)
}

const NewCollectionPage = () => {
	// Генерируем микроразметку Schema.org
	const generateSchemaOrgScript = () => {
		const schema = {
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: 'Новинки Golden Goose',
			description:
				'Последние поступления коллекций Golden Goose - новые модели премиальной итальянской обуви',
			url: 'https://ggoose.vercel.app/collections/new',
			mainContentOfPage: {
				'@type': 'WebPageElement',
				cssSelector: '.main-content',
			},
			breadcrumb: {
				'@type': 'BreadcrumbList',
				itemListElement: [
					{
						'@type': 'ListItem',
						position: 1,
						name: 'Главная',
						item: 'https://ggoose.vercel.app',
					},
					{
						'@type': 'ListItem',
						position: 2,
						name: 'Коллекции',
						item: 'https://ggoose.vercel.app/collections',
					},
					{
						'@type': 'ListItem',
						position: 3,
						name: 'Новинки',
						item: 'https://ggoose.vercel.app/collections/new',
					},
				],
			},
		}

		return (
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
			/>
		)
	}

	return (
		<Layout>
			{generateSchemaOrgScript()}
			<div className='main-content'>
				<Suspense
					fallback={<div className='py-20 text-center'>Загрузка...</div>}
				>
					<NewCollectionContent />
				</Suspense>
			</div>
		</Layout>
	)
}

export default NewCollectionPage
