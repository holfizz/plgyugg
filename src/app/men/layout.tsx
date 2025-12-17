import type { Metadata } from 'next'

export const metadata: Metadata = {
	title:
		'Купить мужские угги UGG в Москве недорого | Угги мужские МСК | От 8000₽',
	description:
		'Купить мужские угги UGG в Москве недорого ✓ Мужские угги Neumel, Tasman, Classic Short ✓ Цены от 8000₽ ✓ Бесплатная доставка по МСК и МО ✓ Все размеры в наличии ✓ Качественные мужские угги по доступным ценам',
	keywords:
		'угги мужские, купить угги мужские, угги мужские москва, ugg мужские, мужские угги купить в москве, угги мужские мск, угги мужские цена, угги мужские neumel, угги мужские tasman, угги мужские classic, угги мужские зимние, угги мужские теплые, угги мужские с мехом, угги мужские короткие, угги мужские 2024, угги мужские 2025, угги мужские распродажа, угги мужские недорого, угги мужские интернет магазин, ugg neumel, ugg tasman мужские, угги мужские от 8000, угги мужские дешево, угги мужские качественные, модные угги мужские, стильные угги мужские',
	openGraph: {
		title: 'Купить мужские угги UGG в Москве недорого | Цены от 8000₽',
		description:
			'Мужские угги UGG с доставкой по Москве. Neumel, Tasman, Classic Short и другие модели. Качественные угги от 8000₽!',
		url: 'https://plgyugg.vercel.app/men',
		siteName: 'UGG Москва',
		locale: 'ru_RU',
		type: 'website',
		images: [
			{
				url: 'https://plgyugg.vercel.app/categories_men/tasman.webp',
				width: 1200,
				height: 630,
				alt: 'Мужские угги UGG в Москве - купить недорого от 8000₽',
			},
		],
	},
	alternates: {
		canonical: '/men',
	},
}

export default function MenLayout({ children }: { children: React.ReactNode }) {
	return (
		<>
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'CollectionPage',
						name: 'Мужские угги UGG в Москве',
						description:
							'Купить мужские угги UGG в Москве недорого. Цены от 8000₽. Бесплатная доставка.',
						url: 'https://plgyugg.vercel.app/men',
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
									name: 'Мужские угги',
									item: 'https://plgyugg.vercel.app/men',
								},
							],
						},
						mainEntity: {
							'@type': 'ItemList',
							name: 'Мужские угги UGG',
							numberOfItems: 30,
							itemListElement: [
								{
									'@type': 'Product',
									position: 1,
									name: 'UGG Neumel мужские',
									offers: {
										'@type': 'AggregateOffer',
										priceCurrency: 'RUB',
										lowPrice: '8000',
										highPrice: '14000',
										offerCount: '12',
									},
								},
								{
									'@type': 'Product',
									position: 2,
									name: 'UGG Tasman мужские',
									offers: {
										'@type': 'AggregateOffer',
										priceCurrency: 'RUB',
										lowPrice: '9000',
										highPrice: '13000',
										offerCount: '10',
									},
								},
								{
									'@type': 'Product',
									position: 3,
									name: 'UGG Classic Short мужские',
									offers: {
										'@type': 'AggregateOffer',
										priceCurrency: 'RUB',
										lowPrice: '10000',
										highPrice: '15000',
										offerCount: '8',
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
