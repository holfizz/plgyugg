'use client'

import Link from 'next/link'
import Layout from '../components/Layout'
import { useCart } from '../context/CartContext'

export default function FavoritesPage() {
	const { wishlistItems, removeFromWishlist } = useCart()

	const formatPrice = (price: number) => {
		return price.toLocaleString('ru-RU') + ' ₽'
	}

	return (
		<Layout>
			<div className='max-w-screen-xl mx-auto px-4 py-12'>
				<h1 className='text-2xl md:text-3xl font-light mb-8 text-center'>
					Избранное
				</h1>

				{wishlistItems.length === 0 ? (
					<div className='text-center py-16'>
						<p className='text-gray-600 mb-6'>
							У вас пока нет избранных товаров
						</p>
						<Link
							href='/'
							className='inline-block px-6 py-3 bg-black text-white text-sm hover:bg-gray-800 transition-colors'
						>
							Вернуться к покупкам
						</Link>
					</div>
				) : (
					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
						{wishlistItems.map(product => (
							<div key={product.id} className='group relative'>
								<div className='aspect-square overflow-hidden bg-gray-100 mb-3'>
									<Link href={`/product/${product.id}`}>
										<div className='relative w-full h-full transition-transform group-hover:scale-105 duration-300'>
											<img
												src={product.images[0]}
												alt={product.title}
												className='w-full h-full object-cover'
											/>
										</div>
									</Link>
									<button
										onClick={() => removeFromWishlist(product.id)}
										className='absolute top-3 right-3 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors'
										aria-label='Удалить из избранного'
									>
										<svg
											xmlns='http://www.w3.org/2000/svg'
											fill='currentColor'
											viewBox='0 0 24 24'
											strokeWidth={1.5}
											stroke='currentColor'
											className='w-5 h-5 text-red-500'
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
									<p className='mt-1 text-sm font-medium text-gray-900'>
										{formatPrice(product.price)}
									</p>
									<p className='mt-1 text-sm text-gray-500'>
										{product.category === 'women' ? 'Женские' : 'Мужские'}
									</p>
								</div>
								<div className='mt-3'>
									<Link
										href={`/product/${product.id}`}
										className='w-full py-2 px-4 border border-black text-sm text-center inline-block hover:bg-black hover:text-white transition-colors'
									>
										Перейти к товару
									</Link>
								</div>
							</div>
						))}
					</div>
				)}
			</div>
		</Layout>
	)
}
