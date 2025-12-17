'use client'

import { motion } from 'framer-motion'
import Head from 'next/head'
import { useEffect, useState } from 'react'
import BreadcrumbsSchema from '../../components/BreadcrumbsSchema'
import Layout from '../../components/Layout'
import ProductCard from '../../components/ProductCard'
import { Product, products } from '../../data/products'

export default function SuperstarCollection() {
	const [superstarProducts, setSuperstarProducts] = useState<Product[]>([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const filteredProducts = products.filter(
			product => product.collection === 'superstar'
		)
		setSuperstarProducts(filteredProducts)
		setLoading(false)
	}, [])

	const breadcrumbItems = [
		{ name: 'Главная', url: 'https://goldengoose.ru/', position: 1 },
		{
			name: 'Коллекции',
			url: 'https://goldengoose.ru/collections',
			position: 2,
		},
		{
			name: 'Super-Star',
			url: 'https://goldengoose.ru/collections/superstar',
			position: 3,
		},
	]

	const generateCollectionJsonLd = () => {
		const collectionJsonLd = {
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: 'Коллекция Golden Goose Super-Star',
			description:
				'Откройте для себя культовую коллекцию кроссовок Golden Goose Super-Star.',
			url: 'https://goldengoose.ru/collections/superstar',
			publisher: {
				'@type': 'Organization',
				name: 'Golden Goose',
				logo: {
					'@type': 'ImageObject',
					url: 'https://goldengoose.ru/logo.png',
				},
			},
			mainEntity: {
				'@type': 'ItemList',
				itemListElement: superstarProducts.map((product, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					item: {
						'@type': 'Product',
						name: product.title,
						description: product.description,
						image: product.images[0],
						url: `https://goldengoose.ru/product/${product.id}`,
						offers: {
							'@type': 'Offer',
							price: product.price,
							priceCurrency: 'RUB',
							availability: 'https://schema.org/InStock',
						},
					},
				})),
			},
		}
		return (
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
			/>
		)
	}

	const generateSeoMetadata = () => (
		<Head>
			<title>Коллекция Super-Star | Golden Goose Official</title>
			<meta
				name='description'
				content='Откройте для себя культовую коллекцию кроссовок Golden Goose Super-Star.'
			/>
			<meta
				name='keywords'
				content='Golden Goose, Super-Star, кроссовки, премиальная обувь'
			/>
			<link
				rel='canonical'
				href='https://goldengoose.ru/collections/superstar'
			/>
		</Head>
	)

	if (loading) {
		return (
			<Layout>
				<div className='container mx-auto px-4 py-10 text-center'>
					<p>Загрузка...</p>
				</div>
			</Layout>
		)
	}

	return (
		<Layout>
			{generateSeoMetadata()}
			{generateCollectionJsonLd()}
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

			<div className='container mx-auto px-4 mb-16'>
				<h2 className='text-2xl font-bold mb-8 text-center'>
					Коллекция Super-Star
				</h2>
				{superstarProducts.length > 0 ? (
					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
						{superstarProducts.map(product => (
							<ProductCard
								key={product.id}
								id={product.id}
								title={product.title}
								price={product.price}
								oldPrice={product.oldPrice}
								images={product.images}
								category={product.category}
							/>
						))}
					</div>
				) : (
					<p className='text-center'>
						Товары коллекции Super-Star временно недоступны
					</p>
				)}
			</div>

			<div className='container mx-auto px-4 py-16 bg-gray-50'>
				<div className='max-w-4xl mx-auto'>
					<h2 className='text-3xl font-bold mb-6 text-center'>
						О коллекции Super-Star
					</h2>
					<div className='prose prose-lg mx-auto'>
						<p>
							Коллекция <strong>Super-Star</strong> является знаковой для бренда
							Golden Goose. Эти кроссовки легко узнаваемы по характерной звезде
							на боковой стороне, винтажному эффекту и продуманному дизайну.
						</p>
						<p>
							Каждая пара <strong>Super-Star</strong> создается вручную
							итальянскими мастерами, которые привносят уникальные детали в
							каждую модель.
						</p>
						<h3>Особенности коллекции:</h3>
						<ul>
							<li>Узнаваемая звезда на боковой части</li>
							<li>Эффект состаренности, созданный вручную</li>
							<li>Премиальные материалы: натуральная кожа и замша</li>
							<li>Комфортная стелька с технологией амортизации</li>
							<li>Прочная резиновая подошва</li>
							<li>Доступны модели для мужчин и женщин</li>
						</ul>
					</div>
				</div>
			</div>
		</Layout>
	)
}
