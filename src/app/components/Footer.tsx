'use client'

import Link from 'next/link'

const Footer = () => {
	const currentYear = new Date().getFullYear()

	return (
		<footer className='bg-black text-white'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				{/* Main Footer Content */}
				<div className='py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12'>
					{/* Customer Service */}
					<div>
						<h3 className='text-xs font-normal uppercase tracking-widest mb-6'>
							ОБСЛУЖИВАНИЕ КЛИЕНТОВ
						</h3>
						<ul className='space-y-3'>
							<li>
								<Link
									href='/contacts'
									className='text-xs text-gray-400 hover:text-white transition-opacity duration-200 uppercase tracking-wide'
								>
									Контакты
								</Link>
							</li>
							<li>
								<Link
									href='/faq'
									className='text-xs text-gray-400 hover:text-white transition-opacity duration-200 uppercase tracking-wide'
								>
									FAQ
								</Link>
							</li>
							<li>
								<Link
									href='/size-guide'
									className='text-xs text-gray-400 hover:text-white transition-opacity duration-200 uppercase tracking-wide'
								>
									Таблица размеров
								</Link>
							</li>
						</ul>
					</div>

					{/* About */}
					<div>
						<h3 className='text-xs font-normal uppercase tracking-widest mb-6'>
							О БРЕНДЕ
						</h3>
						<ul className='space-y-3'>
							<li>
								<Link
									href='/about'
									className='text-xs text-gray-400 hover:text-white transition-opacity duration-200 uppercase tracking-wide'
								>
									О UGG
								</Link>
							</li>
							<li>
								<Link
									href='/blog'
									className='text-xs text-gray-400 hover:text-white transition-opacity duration-200 uppercase tracking-wide'
								>
									Блог
								</Link>
							</li>
						</ul>
					</div>

					{/* Legal */}
					<div>
						<h3 className='text-xs font-normal uppercase tracking-widest mb-6'>
							ПРАВОВАЯ ИНФОРМАЦИЯ
						</h3>
						<ul className='space-y-3'>
							<li>
								<Link
									href='/privacy'
									className='text-xs text-gray-400 hover:text-white transition-opacity duration-200 uppercase tracking-wide'
								>
									Политика конфиденциальности
								</Link>
							</li>
							<li>
								<Link
									href='/terms'
									className='text-xs text-gray-400 hover:text-white transition-opacity duration-200 uppercase tracking-wide'
								>
									Условия использования
								</Link>
							</li>
							<li>
								<Link
									href='/cookies'
									className='text-xs text-gray-400 hover:text-white transition-opacity duration-200 uppercase tracking-wide'
								>
									Политика cookies
								</Link>
							</li>
						</ul>
					</div>

					{/* Newsletter */}
					<div>
						<h3 className='text-xs font-normal uppercase tracking-widest mb-6'>
							НОВОСТИ И АКЦИИ
						</h3>
						<p className='text-xs text-gray-400 mb-4 leading-relaxed'>
							Подпишитесь на рассылку и получайте эксклюзивные предложения
						</p>
						<div className='flex flex-col gap-3'>
							<input
								type='email'
								placeholder='Email'
								className='bg-transparent border border-gray-700 px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-white transition-colors'
							/>
							<button className='bg-white text-black px-4 py-2 text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors duration-200'>
								Подписаться
							</button>
						</div>
						<div className='mt-6 flex gap-4'>
							<a
								href='https://t.me/+79888778089'
								target='_blank'
								rel='noopener noreferrer'
								className='text-gray-400 hover:text-white transition-opacity duration-200'
								aria-label='Telegram'
							>
								<svg
									className='w-5 h-5'
									viewBox='0 0 24 24'
									fill='currentColor'
								>
									<path d='M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.696 8.223l-1.847 8.702c-.138.646-.505.806-1.025.5l-2.832-2.085-1.367 1.316c-.151.151-.278.278-.572.278l.202-2.885 5.241-4.728c.228-.206-.05-.317-.353-.111l-6.459 4.064-2.782-.865c-.603-.187-.613-.603.126-.893l10.833-4.173c.504-.187.946.112.788.88z' />
								</svg>
							</a>
							<a
								href='https://wa.me/79888778089'
								target='_blank'
								rel='noopener noreferrer'
								className='text-gray-400 hover:text-white transition-opacity duration-200'
								aria-label='WhatsApp'
							>
								<svg
									className='w-5 h-5'
									viewBox='0 0 24 24'
									fill='currentColor'
								>
									<path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' />
								</svg>
							</a>
						</div>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className='border-t border-gray-800 py-6'>
					<div className='flex flex-col md:flex-row justify-between items-center gap-4'>
						<div className='flex items-center gap-4'>
							<img
								src='/plgy_logo.PNG'
								alt='PLGY Logo'
								className='h-8 w-auto object-contain brightness-0 invert'
							/>
							<p className='text-xs text-gray-500 uppercase tracking-wide'>
								© {currentYear} UGG. Все права защищены.
							</p>
						</div>
						<div className='flex items-center gap-6'>
							<span className='text-xs text-gray-500 uppercase tracking-wide'>
								Россия
							</span>
							<a
								href='tel:+79888778089'
								className='text-xs text-gray-400 hover:text-white transition-opacity duration-200'
							>
								+7 988 877-80-89
							</a>
						</div>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
