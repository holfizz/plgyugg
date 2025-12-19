'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Layout from '../components/Layout'

const fadeInUp = {
	hidden: { opacity: 0, y: 20 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.5 },
	},
}

export default function AboutPage() {
	return (
		<Layout>
			{/* Breadcrumbs */}
			<nav className='bg-stone-50 py-3 border-b border-stone-200'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<ol className='flex items-center space-x-2 text-sm'>
						<li>
							<Link
								href='/'
								className='text-gray-600 hover:text-black transition-colors'
							>
								Главная
							</Link>
						</li>
						<li className='text-gray-400'>/</li>
						<li className='text-black font-medium'>О нас</li>
					</ol>
				</div>
			</nav>

			<div className='bg-white py-16'>
				<div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
					<motion.div
						initial='hidden'
						animate='visible'
						variants={fadeInUp}
						className='text-center mb-12'
					>
						<h1
							className='text-4xl md:text-5xl font-bold mb-6 uppercase'
							style={{ fontFamily: 'var(--font-din-pro)' }}
						>
							О магазине угги UGG
						</h1>
						<p className='text-lg text-gray-600'>
							Качественные угги по доступным ценам с доставкой по всей России
						</p>
					</motion.div>

					<motion.div
						initial='hidden'
						animate='visible'
						variants={fadeInUp}
						className='prose prose-lg max-w-none'
					>
						<div className='bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 mb-8'>
							<h2
								className='text-2xl font-bold mb-4 uppercase'
								style={{ fontFamily: 'var(--font-din-pro)' }}
							>
								Наша миссия
							</h2>
							<p className='text-gray-700 leading-relaxed'>
								Мы создали интернет-магазин угги UGG, чтобы каждый мог купить
								качественную и стильную обувь по доступным ценам. Наша цель —
								предложить лучшие угги UGG с быстрой доставкой по Москве,
								Санкт-Петербургу и всей России.
							</p>
						</div>

						<div className='mb-8'>
							<h2
								className='text-2xl font-bold mb-4 uppercase'
								style={{ fontFamily: 'var(--font-din-pro)' }}
							>
								Почему выбирают нас
							</h2>
							<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
								<div className='bg-stone-50 rounded-lg p-6'>
									<div className='w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mb-4'>
										<svg
											className='w-6 h-6 text-white'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
											/>
										</svg>
									</div>
									<h3 className='text-lg font-bold mb-2'>Лучшие цены</h3>
									<p className='text-sm text-gray-600'>
										Угги UGG от 8000₽. Мы предлагаем самые выгодные цены на
										качественную обувь в России.
									</p>
								</div>

								<div className='bg-stone-50 rounded-lg p-6'>
									<div className='w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mb-4'>
										<svg
											className='w-6 h-6 text-white'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M13 10V3L4 14h7v7l9-11h-7z'
											/>
										</svg>
									</div>
									<h3 className='text-lg font-bold mb-2'>Быстрая доставка</h3>
									<p className='text-sm text-gray-600'>
										Бесплатная доставка по Москве и МО. Отправка в день заказа
										по всей России.
									</p>
								</div>

								<div className='bg-stone-50 rounded-lg p-6'>
									<div className='w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mb-4'>
										<svg
											className='w-6 h-6 text-white'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
											/>
										</svg>
									</div>
									<h3 className='text-lg font-bold mb-2'>Гарантия качества</h3>
									<p className='text-sm text-gray-600'>
										Каждая пара угги проходит проверку. Возврат в течение 14
										дней.
									</p>
								</div>

								<div className='bg-stone-50 rounded-lg p-6'>
									<div className='w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center mb-4'>
										<svg
											className='w-6 h-6 text-white'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4'
											/>
										</svg>
									</div>
									<h3 className='text-lg font-bold mb-2'>Большой выбор</h3>
									<p className='text-sm text-gray-600'>
										Все популярные модели: Classic Mini, Ultra Mini, Tazz,
										Tasman и другие.
									</p>
								</div>
							</div>
						</div>

						<div className='bg-stone-50 rounded-2xl p-8 mb-8'>
							<h2
								className='text-2xl font-bold mb-4 uppercase'
								style={{ fontFamily: 'var(--font-din-pro)' }}
							>
								Наш ассортимент
							</h2>
							<p className='text-gray-700 leading-relaxed mb-4'>
								В нашем интернет-магазине представлен широкий выбор угги UGG для
								женщин и мужчин:
							</p>
							<ul className='space-y-2 text-gray-700'>
								<li className='flex items-start gap-2'>
									<span className='text-amber-500 mt-1'>•</span>
									<span>
										<strong>UGG Classic Mini</strong> — классические короткие
										угги, самая популярная модель
									</span>
								</li>
								<li className='flex items-start gap-2'>
									<span className='text-amber-500 mt-1'>•</span>
									<span>
										<strong>UGG Ultra Mini</strong> — ультракороткие угги,
										трендовая модель 2024-2025
									</span>
								</li>
								<li className='flex items-start gap-2'>
									<span className='text-amber-500 mt-1'>•</span>
									<span>
										<strong>UGG Tazz</strong> — стильные тапочки-слипоны с
										платформой
									</span>
								</li>
								<li className='flex items-start gap-2'>
									<span className='text-amber-500 mt-1'>•</span>
									<span>
										<strong>UGG Tasman</strong> — угги с плетением,
										универсальная модель
									</span>
								</li>
								<li className='flex items-start gap-2'>
									<span className='text-amber-500 mt-1'>•</span>
									<span>
										<strong>UGG Classic Short</strong> — классические средние
										угги
									</span>
								</li>
								<li className='flex items-start gap-2'>
									<span className='text-amber-500 mt-1'>•</span>
									<span>
										<strong>UGG Platform</strong> — угги на платформе для
										дополнительного комфорта
									</span>
								</li>
							</ul>
						</div>

						<div className='mb-8'>
							<h2
								className='text-2xl font-bold mb-4 uppercase'
								style={{ fontFamily: 'var(--font-din-pro)' }}
							>
								Доставка по России
							</h2>
							<p className='text-gray-700 leading-relaxed mb-4'>
								Мы доставляем угги UGG в любой город России:
							</p>
							<div className='grid grid-cols-2 md:grid-cols-3 gap-3 mb-4'>
								{[
									'Москва',
									'Санкт-Петербург',
									'Казань',
									'Екатеринбург',
									'Новосибирск',
									'Краснодар',
									'Нижний Новгород',
									'Челябинск',
									'Самара',
									'Омск',
									'Ростов-на-Дону',
									'Уфа',
								].map(city => (
									<div
										key={city}
										className='bg-white border border-stone-200 rounded-lg p-3 text-center'
									>
										<span className='text-sm font-medium'>{city}</span>
									</div>
								))}
							</div>
							<p className='text-gray-700 leading-relaxed'>
								<strong>Бесплатная доставка</strong> по Москве и Московской
								области. Доставка в Санкт-Петербург, Казань, Екатеринбург и
								другие города — от 2 дней через СДЭК, Boxberry и Почту России.
							</p>
						</div>

						<div className='bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8'>
							<h2
								className='text-2xl font-bold mb-4 uppercase'
								style={{ fontFamily: 'var(--font-din-pro)' }}
							>
								Контакты
							</h2>
							<div className='space-y-3 text-gray-700'>
								<p className='flex items-center gap-3'>
									<svg
										className='w-5 h-5 text-amber-500'
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
										/>
									</svg>
									<a
										href='tel:+79888778089'
										className='hover:text-amber-600 transition-colors font-medium'
									>
										+7 988 877-80-89
									</a>
								</p>
								<p className='flex items-center gap-3'>
									<svg
										className='w-5 h-5 text-amber-500'
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
										/>
									</svg>
									<a
										href='mailto:revaz.khubaev@mail.ru'
										className='hover:text-amber-600 transition-colors'
									>
										revaz.khubaev@mail.ru
									</a>
								</p>
								<p className='flex items-start gap-3'>
									<svg
										className='w-5 h-5 text-amber-500 mt-0.5'
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
										/>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
										/>
									</svg>
									<span>Москва, ул. Тверская, 10</span>
								</p>
								<p className='flex items-center gap-3'>
									<svg
										className='w-5 h-5 text-amber-500'
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
										/>
									</svg>
									<span>Ежедневно с 09:00 до 21:00</span>
								</p>
							</div>
						</div>
					</motion.div>

					<motion.div
						initial='hidden'
						animate='visible'
						variants={fadeInUp}
						className='text-center mt-12'
					>
						<Link
							href='/collections'
							className='inline-block px-10 py-4 bg-black text-white text-sm font-bold uppercase tracking-widest hover:bg-amber-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105'
						>
							Смотреть каталог угги →
						</Link>
					</motion.div>
				</div>
			</div>

			{/* JSON-LD для страницы О нас */}
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'AboutPage',
						name: 'О магазине угги UGG в Москве',
						description:
							'Интернет-магазин угги UGG с доставкой по России. Качественные угги по доступным ценам от 8000₽.',
						url: 'https://plgyugg.vercel.app/about',
						mainEntity: {
							'@type': 'Organization',
							name: 'UGG Москва',
							url: 'https://plgyugg.vercel.app',
							logo: 'https://plgyugg.vercel.app/logo.png',
							contactPoint: {
								'@type': 'ContactPoint',
								telephone: '+7 988 877-80-89',
								contactType: 'customer service',
								email: 'revaz.khubaev@mail.ru',
								areaServed: 'RU',
								availableLanguage: ['Russian'],
							},
							address: {
								'@type': 'PostalAddress',
								streetAddress: 'ул. Тверская, 10',
								addressLocality: 'Москва',
								addressCountry: 'RU',
							},
						},
					}),
				}}
			/>
		</Layout>
	)
}
