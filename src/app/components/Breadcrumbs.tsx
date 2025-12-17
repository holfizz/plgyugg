'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'
import BreadcrumbsSchema from './BreadcrumbsSchema'

interface BreadcrumbSegment {
	name: string
	href: string
}

/**
 * Компонент навигационных хлебных крошек
 * Автоматически генерирует навигацию на основе текущего URL
 */
export default function Breadcrumbs() {
	const pathname = usePathname()
	const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbSegment[]>([])

	useEffect(() => {
		if (pathname) {
			// Разбиваем путь на сегменты и форматируем
			const segments = pathname.split('/').filter(segment => segment !== '')

			// Создаем массив сегментов для хлебных крошек
			const pathSegments: BreadcrumbSegment[] = [{ name: 'Главная', href: '/' }]

			// Строим URL для каждого сегмента
			let currentPath = ''
			segments.forEach(segment => {
				currentPath += `/${segment}`

				// Преобразуем slug в читаемое название
				let readableName = segment.charAt(0).toUpperCase() + segment.slice(1)

				// Заменяем идентификаторы и слаги на читаемые названия
				if (segment === 'women') readableName = 'Женская коллекция'
				if (segment === 'men') readableName = 'Мужская коллекция'
				if (segment === 'kids') readableName = 'Детская коллекция'
				if (segment === 'collections') readableName = 'Коллекции'
				if (segment === 'product') readableName = 'Товар'
				if (segment === 'superstar') readableName = 'Super-Star'
				if (segment === 'ballstar') readableName = 'Ball Star'
				if (segment === 'about') readableName = 'О бренде'

				pathSegments.push({ name: readableName, href: currentPath })
			})

			setBreadcrumbs(pathSegments)
		}
	}, [pathname])

	// Если находимся на главной странице, не показываем хлебные крошки
	if (pathname === '/') return null

	// Формируем структурированные данные для Schema.org
	const schemaItems = breadcrumbs.map((crumb, index) => ({
		name: crumb.name,
		url: `https://goldengoose.ru${crumb.href}`,
		position: index + 1,
	}))

	return (
		<nav
			aria-label='Навигация по сайту'
			className='max-w-screen-xl mx-auto px-4 py-3'
		>
			<BreadcrumbsSchema items={schemaItems} />

			<ol className='flex flex-wrap text-sm text-gray-500'>
				{breadcrumbs.map((crumb, index) => (
					<Fragment key={crumb.href}>
						<li className='flex items-center'>
							{index < breadcrumbs.length - 1 ? (
								<Link
									href={crumb.href}
									className='hover:text-black transition-colors'
								>
									{crumb.name}
								</Link>
							) : (
								<span className='font-medium text-gray-800'>{crumb.name}</span>
							)}
						</li>

						{/* Разделитель между элементами, кроме последнего */}
						{index < breadcrumbs.length - 1 && (
							<li className='mx-2'>
								<span>/</span>
							</li>
						)}
					</Fragment>
				))}
			</ol>
		</nav>
	)
}
