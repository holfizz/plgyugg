import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: 'Каталог угги UGG в Москве | Все коллекции угги МСК с доставкой',
	description:
		'Полный каталог угги UGG в Москве ✓ Все коллекции: Classic Mini, Ultra Mini, Tazz, Tasman, Neumel ✓ Женские и мужские угги ✓ Цены от 15000₽ ✓ Бесплатная доставка по МСК',
	keywords:
		'каталог угги, угги коллекции, ugg коллекции, угги москва каталог, все угги, угги classic mini, угги ultra mini, угги tazz, угги tasman, угги neumel, угги platform, угги 2024, угги 2025, угги новая коллекция, угги интернет магазин москва, купить угги каталог',
	openGraph: {
		title: 'Каталог угги UGG | Все коллекции в Москве',
		description:
			'Полный каталог оригинальных угги UGG. Все коллекции с доставкой по Москве.',
		url: 'https://plgyugg.vercel.app/collections',
		siteName: 'UGG Москва',
		locale: 'ru_RU',
		type: 'website',
	},
	alternates: {
		canonical: '/collections',
	},
}

export default function CollectionsLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return <>{children}</>
}
