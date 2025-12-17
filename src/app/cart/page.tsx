'use client'

import Link from 'next/link'
import { useState } from 'react'
import Layout from '../components/Layout'
import { useCart } from '../context/CartContext'

export default function CartPage() {
	const {
		cartItems,
		removeFromCart,
		increaseQuantity,
		decreaseQuantity,
		cartTotal,
	} = useCart()

	const [checkoutMethod, setCheckoutMethod] = useState<
		'telegram' | 'whatsapp' | 'callback' | null
	>(null)
	const [customerName, setCustomerName] = useState('')
	const [customerPhone, setCustomerPhone] = useState('')
	const [isSubmitting, setIsSubmitting] = useState(false)

	const handleCheckout = async () => {
		if (!checkoutMethod) return
		setIsSubmitting(true)

		try {
			const orderData = {
				method: checkoutMethod,
				customerName:
					checkoutMethod === 'callback' ? customerName : 'Не указано',
				customerPhone:
					checkoutMethod === 'callback' ? customerPhone : 'Не указано',
				items: cartItems.map(item => ({
					title: item.product.title,
					size: item.size,
					quantity: item.quantity,
					price: item.product.price,
					total: item.product.price * item.quantity,
				})),
				total: cartTotal,
			}

			if (checkoutMethod === 'telegram') {
				await fetch('/api/send-order', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(orderData),
				})
				const message = encodeURIComponent(
					`Здравствуйте! Хочу оформить заказ:\n\n${cartItems
						.map(
							item =>
								`${item.product.title} - Размер: ${item.size}, Количество: ${
									item.quantity
								}, Цена: ${item.product.price * item.quantity} ₽`
						)
						.join('\n')}\n\nИтого: ${cartTotal} ₽`
				)
				window.location.href = `https://t.me/plgymanager?text=${message}`
			} else if (checkoutMethod === 'whatsapp') {
				await fetch('/api/send-order', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(orderData),
				})
				const message = encodeURIComponent(
					`Здравствуйте! Хочу оформить заказ:\n\n${cartItems
						.map(
							item =>
								`${item.product.title} - Размер: ${item.size}, Количество: ${
									item.quantity
								}, Цена: ${item.product.price * item.quantity} ₽`
						)
						.join('\n')}\n\nИтого: ${cartTotal} ₽`
				)
				window.location.href = `https://wa.me/79888778089?text=${message}`
			} else if (checkoutMethod === 'callback') {
				if (!customerName || !customerPhone) {
					alert('Пожалуйста, заполните имя и телефон')
					setIsSubmitting(false)
					return
				}
				const response = await fetch('/api/send-order', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(orderData),
				})
				if (response.ok) {
					alert(
						'Заказ успешно отправлен! Мы свяжемся с вами в ближайшее время.'
					)
					setCustomerName('')
					setCustomerPhone('')
				} else {
					alert('Произошла ошибка при отправке заказа. Попробуйте еще раз.')
				}
			}
		} catch (error) {
			console.error('Ошибка при оформлении заказа:', error)
			alert('Произошла ошибка. Пожалуйста, попробуйте еще раз.')
		} finally {
			setIsSubmitting(false)
		}
	}

	return (
		<Layout>
			<div className='min-h-screen bg-white'>
				<section className='py-12 bg-white border-b border-gray-100'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<div className='text-center'>
							<h1 className='text-2xl md:text-3xl font-light mb-3 text-black uppercase tracking-wide'>
								Корзина
							</h1>
							{cartItems.length > 0 && (
								<p className='text-xs text-gray-600 uppercase tracking-wider'>
									{cartItems.length}{' '}
									{cartItems.length === 1 ? 'товар' : 'товара'}
								</p>
							)}
						</div>
					</div>
				</section>

				{cartItems.length === 0 ? (
					<div className='text-center py-20'>
						<p className='text-sm text-gray-600 mb-8 uppercase tracking-wider'>
							Ваша корзина пуста
						</p>
						<Link
							href='/collections'
							className='inline-block px-8 py-3 bg-black text-white text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors duration-200'
						>
							Перейти к покупкам
						</Link>
					</div>
				) : (
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
						<div className='grid grid-cols-1 lg:grid-cols-3 gap-12'>
							<div className='lg:col-span-2'>
								<div className='space-y-6'>
									{cartItems.map(item => (
										<div
											key={`${item.product.id}-${item.size}`}
											className='pb-4 md:pb-6 border-b border-gray-100'
										>
											<div className='flex gap-2 sm:gap-3 md:gap-6'>
												<div className='relative w-16 h-20 sm:w-20 sm:h-24 md:w-32 md:h-40 bg-stone-50 flex-shrink-0'>
													<img
														src={item.product.images[0]}
														alt={item.product.title}
														className='w-full h-full object-cover'
													/>
												</div>
												<div className='flex-1 flex flex-col min-w-0'>
													<div className='flex justify-between gap-2 mb-1'>
														<Link
															href={`/product/${item.product.id}`}
															className='text-[10px] sm:text-xs md:text-sm font-normal uppercase tracking-wide hover:opacity-60 transition-opacity line-clamp-2 flex-1'
														>
															{item.product.title}
														</Link>
														<button
															onClick={() =>
																removeFromCart(item.product.id, item.size)
															}
															className='text-gray-400 hover:text-black transition-colors flex-shrink-0'
															aria-label='Удалить'
														>
															<svg
																xmlns='http://www.w3.org/2000/svg'
																fill='none'
																viewBox='0 0 24 24'
																strokeWidth={1.5}
																stroke='currentColor'
																className='w-4 h-4 sm:w-5 sm:h-5'
															>
																<path
																	strokeLinecap='round'
																	strokeLinejoin='round'
																	d='M6 18L18 6M6 6l12 12'
																/>
															</svg>
														</button>
													</div>
													<div className='text-[9px] sm:text-[10px] md:text-xs text-gray-600 uppercase tracking-wider mb-2'>
														<p>Размер: {item.size}</p>
													</div>
													<div className='flex items-center justify-between gap-2 mt-auto'>
														<div className='flex items-center border border-gray-300'>
															<button
																onClick={() =>
																	decreaseQuantity(item.product.id, item.size)
																}
																className='w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center hover:bg-gray-100 transition-colors text-xs'
																disabled={item.quantity <= 1}
															>
																−
															</button>
															<span className='w-7 sm:w-8 md:w-10 h-6 sm:h-7 md:h-8 flex items-center justify-center text-[10px] sm:text-xs'>
																{item.quantity}
															</span>
															<button
																onClick={() =>
																	increaseQuantity(item.product.id, item.size)
																}
																className='w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center hover:bg-gray-100 transition-colors text-xs'
															>
																+
															</button>
														</div>
														<span className='text-[11px] sm:text-xs md:text-sm font-medium whitespace-nowrap'>
															{(
																item.product.price * item.quantity
															).toLocaleString()}{' '}
															₽
														</span>
													</div>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>

							<div className='lg:col-span-1'>
								<div className='border border-gray-200 p-6'>
									<h2 className='text-sm font-normal uppercase tracking-widest mb-6'>
										Оформление заказа
									</h2>
									<div className='space-y-3 mb-6 pb-6 border-b border-gray-100'>
										<div className='flex justify-between text-xs uppercase tracking-wider'>
											<span className='text-gray-600'>Товары</span>
											<span>{cartTotal.toLocaleString()} ₽</span>
										</div>
										<div className='flex justify-between text-xs uppercase tracking-wider'>
											<span className='text-gray-600'>Доставка</span>
											<span>Бесплатно</span>
										</div>
									</div>
									<div className='flex justify-between mb-8'>
										<span className='text-sm font-medium uppercase tracking-wider'>
											Всего
										</span>
										<span className='text-lg font-medium'>
											{cartTotal.toLocaleString()} ₽
										</span>
									</div>
									<div className='mb-6'>
										<h3 className='text-xs uppercase tracking-widest mb-4 text-gray-600'>
											Способ связи
										</h3>
										<div className='space-y-2'>
											<button
												onClick={() => setCheckoutMethod('telegram')}
												className={`w-full py-3 px-4 text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
													checkoutMethod === 'telegram'
														? 'bg-black text-white'
														: 'bg-white text-black border border-gray-300 hover:border-black'
												}`}
											>
												<svg
													className='w-5 h-5'
													viewBox='0 0 24 24'
													fill='currentColor'
												>
													<path d='M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.696 8.223l-1.847 8.702c-.138.646-.505.806-1.025.5l-2.832-2.085-1.367 1.316c-.151.151-.278.278-.572.278l.202-2.885 5.241-4.728c.228-.206-.05-.317-.353-.111l-6.459 4.064-2.782-.865c-.603-.187-.613-.603.126-.893l10.833-4.173c.504-.187.946.112.788.88z' />
												</svg>
												Telegram
											</button>
											<button
												onClick={() => setCheckoutMethod('whatsapp')}
												className={`w-full py-3 px-4 text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
													checkoutMethod === 'whatsapp'
														? 'bg-black text-white'
														: 'bg-white text-black border border-gray-300 hover:border-black'
												}`}
											>
												<svg
													className='w-5 h-5'
													viewBox='0 0 24 24'
													fill='currentColor'
												>
													<path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' />
												</svg>
												WhatsApp
											</button>
											<button
												onClick={() => setCheckoutMethod('callback')}
												className={`w-full py-3 px-4 text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
													checkoutMethod === 'callback'
														? 'bg-black text-white'
														: 'bg-white text-black border border-gray-300 hover:border-black'
												}`}
											>
												<svg
													xmlns='http://www.w3.org/2000/svg'
													fill='none'
													viewBox='0 0 24 24'
													strokeWidth={1.5}
													stroke='currentColor'
													className='w-5 h-5'
												>
													<path
														strokeLinecap='round'
														strokeLinejoin='round'
														d='M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z'
													/>
												</svg>
												Обратный звонок
											</button>
										</div>
									</div>
									{checkoutMethod === 'callback' && (
										<div className='mb-6 space-y-3'>
											<input
												type='text'
												placeholder='Ваше имя'
												value={customerName}
												onChange={e => setCustomerName(e.target.value)}
												className='w-full py-3 px-4 border border-gray-300 text-xs uppercase tracking-wider focus:outline-none focus:border-black transition-colors'
											/>
											<input
												type='tel'
												placeholder='Ваш телефон'
												value={customerPhone}
												onChange={e => setCustomerPhone(e.target.value)}
												className='w-full py-3 px-4 border border-gray-300 text-xs uppercase tracking-wider focus:outline-none focus:border-black transition-colors'
											/>
										</div>
									)}
									<button
										onClick={handleCheckout}
										disabled={
											!checkoutMethod ||
											isSubmitting ||
											(checkoutMethod === 'callback' &&
												(!customerName || !customerPhone))
										}
										className={`w-full py-3 text-xs uppercase tracking-widest transition-colors ${
											checkoutMethod &&
											!(
												checkoutMethod === 'callback' &&
												(!customerName || !customerPhone)
											) &&
											!isSubmitting
												? 'bg-black text-white hover:bg-gray-800'
												: 'bg-gray-200 text-gray-400 cursor-not-allowed'
										}`}
									>
										{isSubmitting ? 'Отправка...' : 'Оформить заказ'}
									</button>
									<p className='text-xs text-gray-500 mt-4 text-center leading-relaxed'>
										{checkoutMethod === 'callback'
											? 'Мы свяжемся с вами в ближайшее время'
											: 'Вы будете перенаправлены в выбранный мессенджер'}
									</p>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>
		</Layout>
	)
}
