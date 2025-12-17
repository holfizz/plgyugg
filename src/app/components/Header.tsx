'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'

const Header = () => {
	const [isScrolled, setIsScrolled] = useState(false)
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
	const { cartCount, wishlistCount } = useCart()

	useEffect(() => {
		const handleScroll = () => {
			if (window.scrollY > 20) {
				setIsScrolled(true)
			} else {
				setIsScrolled(false)
			}
		}

		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	const toggleMobileMenu = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen)
	}

	const navItems = [
		{ path: '/women', label: 'ЖЕНСКИЕ' },
		{ path: '/men', label: 'МУЖСКИЕ' },
		{ path: '/collections?collection=Classic', label: 'CLASSIC' },
		{ path: '/collections?collection=Tazz', label: 'TAZZ' },
		{ path: '/collections?collection=Neumel', label: 'NEUMEL' },
	]

	return (
		<>
			<div className='sticky top-0 left-0 right-0 z-50 bg-red-700 text-white py-2 text-center'>
				<div className='max-w-7xl mx-auto px-2'>
					<p className='font-medium text-[9px] md:text-xs whitespace-nowrap overflow-hidden text-ellipsis'>
						🎄 ДОСТАВКА ПО МОСКВЕ В ДЕНЬ ОБРАЩЕНИЯ • ОПЛАТА ПОСЛЕ ПРИМЕРКИ 🎁
					</p>
				</div>
			</div>

			<header
				className={`sticky top-[29px] left-0 right-0 z-40 transition-all duration-300 ${
					isScrolled ? 'bg-white shadow-md' : 'bg-white shadow-sm'
				}`}
			>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='flex items-center justify-between h-16 md:h-20'>
						<div className='flex-shrink-0'>
							<Link href='/' className='flex items-center group'>
								<div className='hidden md:block relative w-[100px] h-[45px] transition-transform duration-300 group-hover:scale-105'>
									<img
										src='/logo.png'
										alt='UGG'
										className='w-full h-full object-contain'
									/>
								</div>
								<div className='md:hidden relative w-[35px] h-[35px] transition-transform duration-300 group-hover:scale-110'>
									<img
										src='/logo.png'
										alt='UGG'
										className='w-full h-full object-contain'
									/>
								</div>
							</Link>
						</div>

						<nav className='hidden lg:flex items-center justify-center space-x-8'>
							{navItems.map(item => (
								<Link
									key={item.path}
									href={item.path}
									className='text-xs font-normal text-black hover:opacity-60 transition-opacity duration-200 uppercase tracking-widest'
								>
									{item.label}
								</Link>
							))}
						</nav>

						<div className='flex items-center space-x-4'>
							<Link
								href='/favorites'
								className='relative p-1 text-black hover:opacity-60 transition-opacity duration-200'
								aria-label={`Избранное${
									wishlistCount > 0 ? ` (${wishlistCount})` : ''
								}`}
							>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.2}
									stroke='currentColor'
									className='w-7 h-7'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z'
									/>
								</svg>
								{wishlistCount > 0 && (
									<span className='absolute -top-1 -right-1 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-medium'>
										{wishlistCount}
									</span>
								)}
							</Link>

							<Link
								href='/cart'
								className='relative p-1 text-black hover:opacity-60 transition-opacity duration-200'
								aria-label={`Корзина${cartCount > 0 ? ` (${cartCount})` : ''}`}
							>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={1.2}
									stroke='currentColor'
									className='w-7 h-7'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z'
									/>
								</svg>
								{cartCount > 0 && (
									<span className='absolute -top-1 -right-1 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-medium'>
										{cartCount}
									</span>
								)}
							</Link>
						</div>

						<div className='lg:hidden'>
							<button
								onClick={toggleMobileMenu}
								className='p-1 text-black hover:opacity-60 focus:outline-none transition-opacity duration-200'
								aria-label='Открыть меню'
							>
								<svg
									className='h-5 w-5'
									fill='none'
									viewBox='0 0 24 24'
									stroke='currentColor'
									strokeWidth={1.2}
								>
									{isMobileMenuOpen ? (
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M6 18L18 6M6 6l12 12'
										/>
									) : (
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M4 6h16M4 12h16M4 18h16'
										/>
									)}
								</svg>
							</button>
						</div>
					</div>
				</div>

				{isMobileMenuOpen && (
					<div className='lg:hidden bg-white border-t border-gray-100 animate-fadeIn'>
						<div className='px-4 py-4 space-y-2'>
							{navItems.map(item => (
								<Link
									key={item.path}
									href={item.path}
									className='block py-3 text-xs font-normal text-black hover:opacity-60 transition-opacity duration-200 uppercase tracking-widest'
									onClick={() => setIsMobileMenuOpen(false)}
								>
									{item.label}
								</Link>
							))}
							<div className='mt-4 pt-4 border-t border-gray-200 flex justify-between'>
								<Link
									href='/favorites'
									className='flex items-center px-3 py-2 text-base font-medium text-gray-800 hover:text-gray-600'
									onClick={() => setIsMobileMenuOpen(false)}
								>
									<svg
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='currentColor'
										className='w-5 h-5 mr-2'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z'
										/>
									</svg>
									Избранное
									{wishlistCount > 0 && (
										<span className='ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5 font-medium'>
											{wishlistCount}
										</span>
									)}
								</Link>
								<Link
									href='/cart'
									className='flex items-center px-3 py-2 text-base font-medium text-gray-800 hover:text-gray-600'
									onClick={() => setIsMobileMenuOpen(false)}
								>
									<svg
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='currentColor'
										className='w-5 h-5 mr-2'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z'
										/>
									</svg>
									Корзина
									{cartCount > 0 && (
										<span className='ml-2 bg-black text-white text-xs rounded-full px-2 py-0.5 font-medium'>
											{cartCount}
										</span>
									)}
								</Link>
							</div>
							<div className='mt-4 pt-4 border-t border-gray-200'>
								<div className='flex justify-center mb-3'>
									<img
										src='/logo.png'
										alt='UGG'
										className='w-[220px] object-contain'
									/>
								</div>
								<p className='text-xs text-gray-500 px-3'>
									Телефон: +7 988 877-80-89
								</p>
								<p className='text-xs text-gray-500 px-3 mt-1'>Москва</p>
							</div>
						</div>
					</div>
				)}
			</header>
		</>
	)
}

export default Header
