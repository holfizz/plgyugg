'use client'

import Layout from '../components/Layout'

export default function SizeGuidePage() {
	return (
		<Layout>
			<div className='min-h-screen bg-white'>
				{/* Header */}
				<section className='py-12 bg-white border-b border-gray-100'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<div className='text-center'>
							<h1 className='text-2xl md:text-3xl font-light mb-3 text-black uppercase tracking-wide'>
								Таблица размеров
							</h1>
							<p className='text-xs text-gray-600 uppercase tracking-wider'>
								Подберите идеальный размер Golden Goose
							</p>
						</div>
					</div>
				</section>

				{/* Content */}
				<div className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
					{/* Women's Sizes */}
					<div className='mb-16'>
						<h2 className='text-lg font-light uppercase tracking-wide mb-6 pb-4 border-b border-gray-200'>
							Женские размеры
						</h2>
						<div className='overflow-x-auto'>
							<table className='w-full text-sm'>
								<thead>
									<tr className='border-b border-gray-200'>
										<th className='text-left py-3 px-4 font-normal uppercase tracking-wider text-xs text-gray-600'>
											EU
										</th>
										<th className='text-left py-3 px-4 font-normal uppercase tracking-wider text-xs text-gray-600'>
											US
										</th>
										<th className='text-left py-3 px-4 font-normal uppercase tracking-wider text-xs text-gray-600'>
											UK
										</th>
										<th className='text-left py-3 px-4 font-normal uppercase tracking-wider text-xs text-gray-600'>
											Длина стопы (см)
										</th>
									</tr>
								</thead>
								<tbody>
									{[
										{ eu: 36, us: 6, uk: 3.5, cm: 23 },
										{ eu: 37, us: 7, uk: 4, cm: 23.5 },
										{ eu: 38, us: 7.5, uk: 5, cm: 24 },
										{ eu: 39, us: 8, uk: 5.5, cm: 24.5 },
										{ eu: 40, us: 9, uk: 6.5, cm: 25 },
										{ eu: 41, us: 10, uk: 7, cm: 25.5 },
									].map(size => (
										<tr
											key={size.eu}
											className='border-b border-gray-100 hover:bg-stone-50 transition-colors'
										>
											<td className='py-3 px-4 font-medium'>{size.eu}</td>
											<td className='py-3 px-4 text-gray-600'>{size.us}</td>
											<td className='py-3 px-4 text-gray-600'>{size.uk}</td>
											<td className='py-3 px-4 text-gray-600'>{size.cm}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>

					{/* Men's Sizes */}
					<div className='mb-16'>
						<h2 className='text-lg font-light uppercase tracking-wide mb-6 pb-4 border-b border-gray-200'>
							Мужские размеры
						</h2>
						<div className='overflow-x-auto'>
							<table className='w-full text-sm'>
								<thead>
									<tr className='border-b border-gray-200'>
										<th className='text-left py-3 px-4 font-normal uppercase tracking-wider text-xs text-gray-600'>
											EU
										</th>
										<th className='text-left py-3 px-4 font-normal uppercase tracking-wider text-xs text-gray-600'>
											US
										</th>
										<th className='text-left py-3 px-4 font-normal uppercase tracking-wider text-xs text-gray-600'>
											UK
										</th>
										<th className='text-left py-3 px-4 font-normal uppercase tracking-wider text-xs text-gray-600'>
											Длина стопы (см)
										</th>
									</tr>
								</thead>
								<tbody>
									{[
										{ eu: 41, us: 8, uk: 7, cm: 26 },
										{ eu: 42, us: 8.5, uk: 7.5, cm: 26.5 },
										{ eu: 43, us: 9.5, uk: 8.5, cm: 27 },
										{ eu: 44, us: 10, uk: 9, cm: 27.5 },
										{ eu: 45, us: 11, uk: 10, cm: 28 },
										{ eu: 46, us: 12, uk: 11, cm: 28.5 },
									].map(size => (
										<tr
											key={size.eu}
											className='border-b border-gray-100 hover:bg-stone-50 transition-colors'
										>
											<td className='py-3 px-4 font-medium'>{size.eu}</td>
											<td className='py-3 px-4 text-gray-600'>{size.us}</td>
											<td className='py-3 px-4 text-gray-600'>{size.uk}</td>
											<td className='py-3 px-4 text-gray-600'>{size.cm}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>

					{/* How to Measure */}
					<div className='bg-stone-50 p-8'>
						<h2 className='text-lg font-light uppercase tracking-wide mb-6'>
							Как измерить стопу
						</h2>
						<ol className='space-y-4 text-sm text-gray-700'>
							<li className='flex gap-3'>
								<span className='font-medium text-black'>1.</span>
								<span>
									Встаньте на лист бумаги и обведите контур стопы карандашом
								</span>
							</li>
							<li className='flex gap-3'>
								<span className='font-medium text-black'>2.</span>
								<span>
									Измерьте расстояние от пятки до самого длинного пальца
								</span>
							</li>
							<li className='flex gap-3'>
								<span className='font-medium text-black'>3.</span>
								<span>
									Сравните полученное значение с таблицей размеров выше
								</span>
							</li>
							<li className='flex gap-3'>
								<span className='font-medium text-black'>4.</span>
								<span>
									Если значение находится между двумя размерами, выберите
									больший
								</span>
							</li>
						</ol>
					</div>

					{/* Contact Info */}
					<div className='mt-12 text-center'>
						<p className='text-sm text-gray-600 mb-4'>
							Нужна помощь с выбором размера?
						</p>
						<div className='flex flex-col sm:flex-row gap-4 justify-center'>
							<a
								href='https://t.me/plgymanager'
								target='_blank'
								rel='noopener noreferrer'
								className='inline-block px-6 py-3 bg-black text-white text-xs uppercase tracking-widest hover:bg-gray-800 transition-colors'
							>
								Написать в Telegram
							</a>
							<a
								href='https://wa.me/79888778089'
								target='_blank'
								rel='noopener noreferrer'
								className='inline-block px-6 py-3 border border-black text-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors'
							>
								Написать в WhatsApp
							</a>
						</div>
					</div>
				</div>
			</div>
		</Layout>
	)
}
