'use client'

import { motion } from 'framer-motion'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import Layout from '../../components/Layout'
import ProductCard from '../../components/ProductCard'
import { Product, products } from '../../data/products'

export default function CategoryPage() {
	const params = useParams()
	const [categoryTitle, setCategoryTitle] = useState('')
	const [categoryProducts, setCategoryProducts] = useState<Product[]>([])

	useEffect(() => {
		const category = params.category as string

		if (category) {
			// Фильтруем товары по категории
			const filteredProducts = products.filter(
				product => product.category === category
			)
			setCategoryProducts(filteredProducts)

			// Устанавливаем заголовок категории
			if (category === 'red') {
				setCategoryTitle('КРАСНАЯ КОЛЛЕКЦИЯ')
			} else if (category === 'gray') {
				setCategoryTitle('СЕРАЯ КОЛЛЕКЦИЯ')
			}
		}
	}, [params])

	return (
		<Layout>
			<div className='container mx-auto px-4 py-20'>
				<motion.h1
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					className='text-3xl md:text-4xl font-bold mb-12 text-center'
				>
					{categoryTitle}
				</motion.h1>

				{categoryProducts.length > 0 ? (
					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
						{categoryProducts.map(product => (
							<ProductCard
								key={product.id}
								id={product.id}
								title={product.title}
								price={product.price}
								images={product.images}
								category={product.category}
							/>
						))}
					</div>
				) : (
					<div className='text-center py-12'>
						<p className='text-xl text-gray-600'>
							Товары в данной категории не найдены.
						</p>
					</div>
				)}
			</div>
		</Layout>
	)
}
