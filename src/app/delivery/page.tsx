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

export default function DeliveryPage() {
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
						<li className='text-black font-medium'>Доставка и оплата</li>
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
							Доставка и оплата
						</h1>
						<p className='text-lg text-gray-600'>
							Быстрая доставка угги UGG по всей России
						</p>
					</motion.div>

					<motion.div
						initial='hidden'
						animate='visible'
						variants={fadeInUp}
						className='space-y-8'
					>
						{/* Доставка по Москве */}
						<div className='bg-stone-50 rounded-2xl p-8'>
							<div className='flex items-start gap-4 mb-4'>
								<div className='w-12 h-12 bg-stone-900 flex items-center justify-center flex-shrink-0'>
									<svg
										className='w-6 h-6 text-stone-50'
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
								<div className='flex-1'>
									<h2
										className='text-2xl font-bold mb-3 uppercase'
										style={{ fontFamily: 'var(--font-din-pro)' }}
									>
										Доставка день в день по Москве
									</h2>
									<p className='text-gray-700 mb-4 leading-relaxed'>
										<strong>Бесплатная доставка</strong> по Москве и Московской
										области. Заказывайте утром - получайте вечером!
									</p>
									<ul className='space-y-2 text-gray-700'>
										<li className='flex items-start gap-2'>
											<span className='text-stone-800 mt-1'>•</span>
											<span>
												<strong>Срок доставки:</strong> день в день (при заказе
												до 14:00)
											</span>
										</li>
										<li className='flex items-start gap-2'>
											<span className='text-stone-800 mt-1'>•</span>
											<span>
												<strong>Стоимость:</strong> бесплатно
											</span>
										</li>
										<li className='flex items-start gap-2'>
											<span className='text-stone-800 mt-1'>•</span>
											<span>
												<strong>Оплата:</strong> после примерки (наличные,
												карта, СБП)
											</span>
										</li>
										<li className='flex items-start gap-2'>
											<span className='text-stone-800 mt-1'>•</span>
											<span>
												<strong>Примерка:</strong> можно примерить перед оплатой
											</span>
										</li>
									</ul>
								</div>
							</div>
						</div>

						{/* Доставка по России */}
						<div className='bg-white border-2 border-stone-200 rounded-2xl p-8'>
							<h2
								className='text-2xl font-bold mb-6 uppercase'
								style={{ fontFamily: 'var(--font-din-pro)' }}
							>
								Доставка по России
							</h2>

							<div className='space-y-6'>
								<div>
									<h3 className='text-lg font-bold mb-3'>
										Санкт-Петербург (СПб)
									</h3>
									<p className='text-gray-700 mb-2'>
										Быстрая доставка в Санкт-Петербург
									</p>
									<ul className='space-y-1 text-sm text-gray-600'>
										<li>• Срок: 1-2 дня</li>
										<li>• Стоимость: от 300₽</li>
										<li>• Способ: СДЭК, Boxberry</li>
									</ul>
								</div>

								<div>
									<h3 className='text-lg font-bold mb-3'>
										Крупные города России
									</h3>
									<p className='text-gray-700 mb-2'>
										Казань, Екатеринбург, Новосибирск, Краснодар, Нижний
										Новгород, Челябинск, Самара, Омск, Ростов-на-Дону, Уфа
									</p>
									<ul className='space-y-1 text-sm text-gray-600'>
										<li>• Срок: 2-4 дня</li>
										<li>• Стоимость: от 350₽</li>
										<li>• Способ: СДЭК, Boxberry, Почта России</li>
									</ul>
								</div>

								<div>
									<h3 className='text-lg font-bold mb-3'>Все регионы России</h3>
									<p className='text-gray-700 mb-2'>
										Доставляем во все города и населенные пункты РФ
									</p>
									<ul className='space-y-1 text-sm text-gray-600'>
										<li>• Срок: 3-7 дней</li>
										<li>• Стоимость: от 400₽</li>
										<li>• Способ: СДЭК, Boxberry, Почта России</li>
									</ul>
								</div>
							</div>
						</div>

						{/* Способы оплаты */}
						<div className='bg-stone-50 rounded-2xl p-8'>
							<h2
								className='text-2xl font-bold mb-6 uppercase'
								style={{ fontFamily: 'var(--font-din-pro)' }}
							>
								Способы оплаты
							</h2>
							<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
								<div>
									<h3 className='text-lg font-bold mb-3'>Для Москвы</h3>
									<ul className='space-y-2 text-gray-700'>
										<li className='flex items-center gap-2'>
											<svg
												className='w-5 h-5 text-stone-800'
												fill='currentColor'
												viewBox='0 0 20 20'
											>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
													clipRule='evenodd'
												/>
											</svg>
											<span>Наличные курьеру</span>
										</li>
										<li className='flex items-center gap-2'>
											<svg
												className='w-5 h-5 text-stone-800'
												fill='currentColor'
												viewBox='0 0 20 20'
											>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
													clipRule='evenodd'
												/>
											</svg>
											<span>Банковская карта</span>
										</li>
										<li className='flex items-center gap-2'>
											<svg
												className='w-5 h-5 text-stone-800'
												fill='currentColor'
												viewBox='0 0 20 20'
											>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
													clipRule='evenodd'
												/>
											</svg>
											<span>СБП (Система быстрых платежей)</span>
										</li>
										<li className='flex items-center gap-2'>
											<svg
												className='w-5 h-5 text-stone-800'
												fill='currentColor'
												viewBox='0 0 20 20'
											>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
													clipRule='evenodd'
												/>
											</svg>
											<span>Apple Pay / Google Pay</span>
										</li>
									</ul>
								</div>

								<div>
									<h3 className='text-lg font-bold mb-3'>Для регионов</h3>
									<ul className='space-y-2 text-gray-700'>
										<li className='flex items-center gap-2'>
											<svg
												className='w-5 h-5 text-stone-800'
												fill='currentColor'
												viewBox='0 0 20 20'
											>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
													clipRule='evenodd'
												/>
											</svg>
											<span>Оплата онлайн на сайте</span>
										</li>
										<li className='flex items-center gap-2'>
											<svg
												className='w-5 h-5 text-stone-800'
												fill='currentColor'
												viewBox='0 0 20 20'
											>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
													clipRule='evenodd'
												/>
											</svg>
											<span>Наличные при получении</span>
										</li>
										<li className='flex items-center gap-2'>
											<svg
												className='w-5 h-5 text-stone-800'
												fill='currentColor'
												viewBox='0 0 20 20'
											>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
													clipRule='evenodd'
												/>
											</svg>
											<span>Карта в пункте выдачи</span>
										</li>
										<li className='flex items-center gap-2'>
											<svg
												className='w-5 h-5 text-stone-800'
												fill='currentColor'
												viewBox='0 0 20 20'
											>
												<path
													fillRule='evenodd'
													d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
													clipRule='evenodd'
												/>
											</svg>
											<span>Рассрочка (уточняйте)</span>
										</li>
									</ul>
								</div>
							</div>
						</div>

						{/* Возврат и обмен */}
						<div className='bg-white border-2 border-stone-200 rounded-2xl p-8'>
							<h2
								className='text-2xl font-bold mb-6 uppercase'
								style={{ fontFamily: 'var(--font-din-pro)' }}
							>
								Возврат и обмен
							</h2>
							<div className='space-y-4 text-gray-700'>
								<p>
									<strong>Возврат в течение 14 дней</strong> с момента получения
									заказа, если товар не подошел по размеру или не понравился.
								</p>
								<p>
									<strong>Условия возврата:</strong>
								</p>
								<ul className='space-y-2 ml-4'>
									<li>• Товар не был в использовании</li>
									<li>• Сохранены все бирки и упаковка</li>
									<li>• Товарный вид не нарушен</li>
								</ul>
								<p className='mt-4'>
									<strong>Обмен:</strong> Возможен обмен на другой размер или
									модель при наличии на складе.
								</p>
								<p className='mt-4'>
									<strong>Возврат денег:</strong> В течение 3-5 рабочих дней на
									карту или тем же способом, которым была произведена оплата.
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
							href='/contacts'
							className='inline-block px-10 py-4 bg-stone-900 text-stone-50 text-sm font-medium uppercase tracking-widest hover:bg-stone-800 transition-all duration-300'
						>
							Связаться с нами
						</Link>
					</motion.div>
				</div>
			</div>
		</Layout>
	)
}
