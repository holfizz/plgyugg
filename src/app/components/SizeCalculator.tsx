'use client'

import { useState } from 'react'

interface SizeResult {
	ru: number
	usa: number | string
	footLength: number
}

const SizeCalculator = () => {
	const [category, setCategory] = useState<'women' | 'men' | 'kids'>('women')
	const [footLength, setFootLength] = useState<string>('')
	const [result, setResult] = useState<SizeResult | null>(null)

	// Таблицы размеров
	const womenSizes = [
		{ ru: 34, usa: 4, footLength: 22.3 },
		{ ru: 35, usa: 5, footLength: 23 },
		{ ru: 36, usa: 6, footLength: 23.7 },
		{ ru: 37, usa: 7, footLength: 24.3 },
		{ ru: 38, usa: 8, footLength: 25 },
		{ ru: 39, usa: 9, footLength: 25.7 },
		{ ru: 40, usa: 10, footLength: 26.3 },
		{ ru: 41, usa: 11, footLength: 27 },
		{ ru: 42, usa: 12, footLength: 27.7 },
	]

	const menSizes = [
		{ ru: 39, usa: 6, footLength: 25.7 },
		{ ru: 40, usa: 7, footLength: 26.4 },
		{ ru: 41, usa: 8, footLength: 27 },
		{ ru: 42, usa: 9, footLength: 27.7 },
		{ ru: 43, usa: 10, footLength: 28.4 },
		{ ru: 44, usa: 11, footLength: 29 },
		{ ru: 45, usa: 12, footLength: 29.7 },
		{ ru: 46, usa: 13, footLength: 30.4 },
		{ ru: 47, usa: 14, footLength: 31 },
		{ ru: 48, usa: 15, footLength: 31.7 },
		{ ru: 49, usa: 16, footLength: 32.3 },
		{ ru: 50, usa: 17, footLength: 33 },
	]

	const kidsSizes = [
		{ ru: 19, usa: 3.5, footLength: 12.4 },
		{ ru: 20, usa: 4, footLength: 13 },
		{ ru: 21, usa: 5, footLength: 13.7 },
		{ ru: 22, usa: 6, footLength: 14.4 },
		{ ru: 23, usa: 7, footLength: 15 },
		{ ru: 24, usa: 7.5, footLength: 15.7 },
		{ ru: 25, usa: 8, footLength: 16.4 },
		{ ru: 26, usa: 9, footLength: 17 },
		{ ru: 27, usa: 10, footLength: 17.7 },
		{ ru: 28, usa: 11, footLength: 18.4 },
		{ ru: 29, usa: 12, footLength: 19 },
		{ ru: 30, usa: 12.5, footLength: 19.7 },
		{ ru: 31, usa: 13, footLength: 20.4 },
		{ ru: 32, usa: 1, footLength: 21.2 },
		{ ru: 33, usa: 1.5, footLength: 21.7 },
		{ ru: 34, usa: 2, footLength: 22.4 },
		{ ru: 35, usa: 3, footLength: 23 },
		{ ru: 36, usa: 4, footLength: 23.7 },
		{ ru: 37, usa: 5, footLength: 24.3 },
		{ ru: 38, usa: 5.5, footLength: 25 },
		{ ru: 39, usa: 6, footLength: 25.7 },
		{ ru: 40, usa: 6.5, footLength: 26.3 },
	]

	const getSizeTable = () => {
		switch (category) {
			case 'women':
				return womenSizes
			case 'men':
				return menSizes
			case 'kids':
				return kidsSizes
			default:
				return womenSizes
		}
	}

	const calculateSize = () => {
		const length = parseFloat(footLength)
		if (!length || length < 10 || length > 35) {
			setResult(null)
			return
		}

		const sizeTable = getSizeTable()

		// Находим ближайший размер
		let closestSize = sizeTable[0]
		let minDiff = Math.abs(length - closestSize.footLength)

		for (const size of sizeTable) {
			const diff = Math.abs(length - size.footLength)
			if (diff < minDiff) {
				minDiff = diff
				closestSize = size
			}
		}

		setResult(closestSize)
	}

	const getCategoryLabel = () => {
		switch (category) {
			case 'women':
				return 'Женщина'
			case 'men':
				return 'Мужчина'
			case 'kids':
				return 'Ребенок'
			default:
				return 'Женщина'
		}
	}

	return (
		<div className='max-w-2xl mx-auto'>
			<div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
				{/* Форма калькулятора */}
				<div>
					<h3 className='text-lg font-medium mb-4 text-white'>
						Подберите свой размер
					</h3>

					{/* Выбор категории */}
					<div className='mb-4'>
						<label className='block text-sm font-medium text-gray-300 mb-2'>
							Категория
						</label>
						<div className='grid grid-cols-3 gap-2'>
							{(['women', 'men', 'kids'] as const).map(cat => (
								<button
									key={cat}
									onClick={() => {
										setCategory(cat)
										setResult(null)
									}}
									className={`py-2 px-3 text-sm rounded transition-all ${
										category === cat
											? 'bg-white text-black'
											: 'bg-gray-700 text-white hover:bg-gray-600'
									}`}
								>
									{cat === 'women'
										? 'Женщина'
										: cat === 'men'
										? 'Мужчина'
										: 'Ребенок'}
								</button>
							))}
						</div>
					</div>

					{/* Ввод длины стопы */}
					<div className='mb-6'>
						<label className='block text-sm font-medium text-gray-300 mb-2'>
							Длина стопы (см)
						</label>
						<input
							type='number'
							value={footLength}
							onChange={e => setFootLength(e.target.value)}
							placeholder='Например: 25.5'
							step='0.1'
							min='10'
							max='35'
							className='w-full px-3 py-2 bg-gray-700 text-white rounded border border-gray-600 focus:border-white focus:outline-none'
						/>
					</div>

					{/* Кнопка расчета */}
					<button
						onClick={calculateSize}
						disabled={!footLength}
						className={`w-full py-3 rounded font-medium transition-all ${
							footLength
								? 'bg-white text-black hover:bg-gray-100'
								: 'bg-gray-600 text-gray-400 cursor-not-allowed'
						}`}
					>
						Подобрать размер
					</button>
				</div>

				{/* Результат */}
				<div>
					<h3 className='text-lg font-medium mb-4 text-white'>Ваш размер</h3>

					{result ? (
						<div className='bg-white text-black rounded-lg p-6'>
							<div className='text-center mb-4'>
								<div className='text-sm text-gray-600 mb-2'>
									{getCategoryLabel()} • Длина стопы: {footLength} см
								</div>
								<div className='text-3xl font-bold mb-2'>{result.ru} RU</div>
								<div className='text-lg text-gray-600'>{result.usa} USA</div>
							</div>

							<div className='border-t pt-4'>
								<div className='text-sm text-gray-600 mb-2'>
									Рекомендуемый размер основан на длине стопы{' '}
									{result.footLength} см
								</div>
								<div className='text-xs text-gray-500'>
									💡 При сомнениях выбирайте размер побольше для большего
									комфорта
								</div>
							</div>
						</div>
					) : (
						<div className='bg-gray-700 rounded-lg p-6 text-center'>
							<div className='text-gray-400 mb-2'>
								<svg
									className='w-12 h-12 mx-auto mb-3'
									fill='none'
									stroke='currentColor'
									viewBox='0 0 24 24'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={1.5}
										d='M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z'
									/>
								</svg>
							</div>
							<p className='text-sm'>
								Выберите категорию и введите длину стопы для расчета размера
							</p>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}

export default SizeCalculator
