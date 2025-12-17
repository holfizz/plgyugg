import type { Metadata } from 'next'

export const metadata: Metadata = {
	title:
		'Купить женские угги UGG в Москве недорого | Угги женские МСК | От 8000₽',
	description:
		'Купить женские угги UGG в Москве недорого ✓ Женские угги Classic Mini, Ultra Mini, Tazz, Tasman ✓ Цены от 8000₽ ✓ Бесплатная доставка по МСК и МО ✓ Все размеры в наличии ✓ Качественные женские угги по доступным ценам',
	keywords:
		'угги женские, купить угги женские, угги женские москва, ugg женские, женские угги купить в москве, угги женские мск, угги женские цена, угги женские classic mini, угги женские ultra mini, угги женские tazz, угги женские tasman, угги женские зимние, угги женские теплые, угги женские с мехом, угги женские короткие, угги женские высокие, угги женские на платформе, угги женские 2024, угги женские 2025, угги женские распродажа, угги женские недорого, угги женские интернет магазин, угги женские от 8000, угги женские дешево, угги женские качественные, модные угги женские, стильные угги женские, трендовые угги женские',
	openGraph: {
		title: 'Купить женские угги UGG в Москве недорого | Цены от 8000₽',
		description:
			'Женские угги UGG с доставкой по Москве. Classic Mini, Ultra Mini, Tazz, Tasman и другие модели. Качественные угги от 8000₽!',
		url: 'https://plgyugg.vercel.app/women',
		siteName: 'UGG Москва',
		locale: 'ru_RU',
		type: 'website',
		images: [
			{
				url: 'https://plgyugg.vercel.app/caregories/ultra_mini.webp',
				width: 1200,
				height: 630,
				alt: 'Женские угги UGG в Москве - купить недорого от 8000₽',
			},
		],
	},
	alternates: {
		canonical: '/women',
	},
}

export default function WomenLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<>
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'CollectionPage',
						name: 'Женские угги UGG в Москве',
						description:
							'Купить женские угги UGG в Москве недорого. Цены от 8000₽. Бесплатная доставка.',
						url: 'https://plgyugg.vercel.app/women',
						breadcrumb: {
							'@type': 'BreadcrumbList',
							itemListElement: [
								{
									'@type': 'ListItem',
									position: 1,
									name: 'Главная',
									item: 'https://plgyugg.vercel.app',
								},
								{
									'@type': 'ListItem',
									position: 2,
									name: 'Женские угги',
									item: 'https://plgyugg.vercel.app/women',
								},
							],
						},
						mainEntity: {
							'@type': 'ItemList',
							name: 'Женские угги UGG',
							numberOfItems: 50,
							itemListElement: [
								{
									'@type': 'Product',
									position: 1,
									name: 'UGG Classic Mini женские',
									offers: {
										'@type': 'AggregateOffer',
										priceCurrency: 'RUB',
										lowPrice: '8000',
										highPrice: '15000',
										offerCount: '20',
									},
								},
								{
									'@type': 'Product',
									position: 2,
									name: 'UGG Ultra Mini женские',
									offers: {
										'@type': 'AggregateOffer',
										priceCurrency: 'RUB',
										lowPrice: '8000',
										highPrice: '14000',
										offerCount: '15',
									},
								},
								{
									'@type': 'Product',
									position: 3,
									name: 'UGG Tazz женские',
									offers: {
										'@type': 'AggregateOffer',
										priceCurrency: 'RUB',
										lowPrice: '9000',
										highPrice: '13000',
										offerCount: '10',
									},
								},
							],
						},
					}),
				}}
			/>
			{children}
		</>
	)
}
