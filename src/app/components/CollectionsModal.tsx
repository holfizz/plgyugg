'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { products } from '../data/products'

interface CollectionsModalProps {
	isOpen: boolean
	onClose: () => void
	category: 'women' | 'men'
}

interface CollectionItem {
	model: string
	image: string
	nameRu: string
}

const CollectionsModal: React.FC<CollectionsModalProps> = ({
	isOpen,
	onClose,
	category,
}) => {
	const [collections, setCollections] = useState<CollectionItem[]>([])

	useEffect(() => {
		if (isOpen) {
			const categoryProducts = products.filter(p => p.category === category)
			const collectionsMap = new Map<string, CollectionItem>()

			categoryProducts.forEach(product => {
				if (!collectionsMap.has(product.collection)) {
					collectionsMap.set(product.collection, {
						model: product.collection,
						image: product.images[0],
						nameRu: translateCollectionName(product.collection),
					})
				}
			})

			const collectionCounts = categoryProducts.reduce((acc, product) => {
				acc[product.collection] = (acc[product.collection] || 0) + 1
				return acc
			}, {} as Record<string, number>)

			const sortedCollections = Array.from(collectionsMap.values()).sort(
				(a, b) =>
					(collectionCounts[b.model] || 0) - (collectionCounts[a.model] || 0)
			)

			setCollections(sortedCollections.slice(0, 12))
		}
	}, [isOpen, category])

	const translateCollectionName = (name: string): string => {
		const translations: Record<string, string> = {
			'Classic Mini': 'Классик Мини',
			'Classic Ultra Mini': 'Ультра Мини',
			'Tazz Platform': 'Тазз Платформа',
			'Classic Short': 'Классик Шорт',
			Neumel: 'Ньюмел',
			Tasman: 'Тасман',
			'Bailey Button': 'Бейли Баттон',
			Lowmel: 'Лоумел',
			'Neumel Platform': 'Ньюмел Платформа',
			Slippers: 'Тапочки',
			Ansley: 'Энсли',
			Dakota: 'Дакота',
			'Goldenstar Clog': 'Голденстар Клог',
			Funkette: 'Фанкетт',
			Stitch: 'Стич',
			Scuff: 'Скафф',
			Ascot: 'Аскот',
		}
		return translations[name] || name
	}

	if (!isOpen) return null

	return (
		<div
			className='fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4'
			onClick={onClose}
		>
			<div
				className='bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto'
				onClick={e => e.stopPropagation()}
			>
				<div className='sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center z-10'>
					<h2 className='text-2xl font-light uppercase tracking-wide'>
						{category === 'women' ? 'Женские коллекции' : 'Мужские коллекции'}
					</h2>
					<button
						onClick={onClose}
						className='text-gray-600 hover:text-black transition-colors'
						aria-label='Закрыть'
					>
						<svg
							xmlns='http://www.w3.org/2000/svg'
							fill='none'
							viewBox='0 0 24 24'
							strokeWidth={1.5}
							stroke='currentColor'
							className='w-6 h-6'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								d='M6 18L18 6M6 6l12 12'
							/>
						</svg>
					</button>
				</div>

				<div className='p-6'>
					<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
						{collections.map(collection => (
							<Link
								key={collection.model}
								href={`/collections?collection=${encodeURIComponent(
									collection.model
								)}`}
								onClick={onClose}
								className='group'
							>
								<div className='relative aspect-square bg-stone-50 mb-3 overflow-hidden'>
									<img
										src={collection.image}
										alt={collection.nameRu}
										className='absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300'
									/>
								</div>
								<h3 className='text-sm font-medium text-center uppercase tracking-wide group-hover:text-gray-600 transition-colors'>
									{collection.nameRu}
								</h3>
								<p className='text-xs text-gray-500 text-center mt-1'>
									{collection.model}
								</p>
							</Link>
						))}
					</div>
				</div>

				<div className='border-t border-gray-200 p-6 text-center'>
					<Link
						href='/collections'
						onClick={onClose}
						className='inline-block py-3 px-8 bg-black text-white text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors'
					>
						Смотреть все коллекции
					</Link>
				</div>
			</div>
		</div>
	)
}

export default CollectionsModal
