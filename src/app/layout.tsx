import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Analytics from './components/Analytics'
import { CartProvider } from './context/CartContext'
import './globals.css'

const inter = Inter({
	subsets: ['latin', 'cyrillic'],
	variable: '--font-inter',
	display: 'swap',
	weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
	title:
		'Купить угги UGG в Москве недорого | Интернет-магазин угги МСК | Цены от 8000₽',
	description:
		'Купить угги UGG в Москве недорого ✓ Женские и мужские угги Classic Mini, Ultra Mini, Tazz, Tasman ✓ Цены от 8000₽ ✓ Бесплатная доставка по Москве и МО ✓ Все размеры в наличии ✓ Качественные угги по доступным ценам',
	keywords:
		'купить угги, угги москва, ugg москва, угги мск, купить ugg, угги купить в москве, угги женские купить, угги мужские купить, угги цена, угги недорого, угги интернет магазин, ugg купить москва, угги classic mini, угги ultra mini, угги tazz, угги tasman, зимние угги, теплые угги, угги 2024, угги 2025, угги распродажа, угги со скидкой, угги доставка, угги россия, ugg russia, ugg classic, ugg mini, ugg platform, угги на платформе, угги короткие, угги высокие, угги с мехом, овчина угги, австралийские угги, угги дешево, угги от 8000, купить угги недорого, угги дешевые, угги качественные, угги стильные, модные угги, трендовые угги',
	authors: [{ name: 'UGG Russia' }],
	creator: 'UGG Russia',
	publisher: 'UGG Russia',
	formatDetection: {
		telephone: true,
		email: true,
		address: true,
	},
	metadataBase: new URL('https://plgyugg.vercel.app'),
	alternates: {
		canonical: '/',
		languages: {
			'ru-RU': 'https://plgyugg.vercel.app',
			'en-US': 'https://plgyugg.vercel.app',
		},
	},
	openGraph: {
		title:
			'Купить угги UGG в Москве недорого | Интернет-магазин угги МСК | От 8000₽',
		description:
			'Купить угги UGG в Москве с бесплатной доставкой. Женские и мужские угги Classic Mini, Ultra Mini, Tazz, Tasman. Цены от 8000₽. Качественные угги по доступным ценам!',
		url: 'https://plgyugg.vercel.app',
		siteName: 'UGG Москва - Интернет-магазин угги',
		images: [
			{
				url: 'https://plgyugg.vercel.app/logo.png',
				width: 1200,
				height: 630,
				alt: 'Купить угги UGG в Москве недорого - интернет-магазин угги от 8000₽',
			},
		],
		locale: 'ru_RU',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Купить угги UGG в Москве недорого | Цены от 8000₽',
		description:
			'Угги UGG с доставкой по Москве и России. Classic Mini, Ultra Mini, Tazz и другие модели. Качественные угги от 8000₽.',
		creator: '@ugg_russia',
		images: ['https://plgyugg.vercel.app/logo.png'],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
	verification: {
		google: '7af803aefbc7148b',
		yandex: '8b463955246dc5f2',
	},
	category: 'fashion',
	other: {
		'og:phone_number': '+7 988 877-80-89',
		'og:email': 'revaz.khubaev@mail.ru',
		'og:locality': 'Москва',
		'og:country-name': 'Россия',
	},
	icons: {
		icon: [
			{ url: '/favicon.ico', sizes: '32x32' },
			{ url: '/logo.png', type: 'image/png' },
			{ url: '/logo.png', sizes: '192x192', type: 'image/png' },
			{ url: '/logo.png', sizes: '512x512', type: 'image/png' },
		],

		shortcut: '/favicon.ico',
	},
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html lang='ru'>
			<head>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'Organization',
							name: 'UGG Москва - Интернет-магазин угги',
							alternateName: ['УГГ Москва', 'Угги МСК', 'UGG МСК'],
							url: 'https://plgyugg.vercel.app',
							logo: 'https://plgyugg.vercel.app/logo.png',
							description:
								'Интернет-магазин угги UGG в Москве. Купить качественные угги с доставкой по МСК и России. Цены от 8000₽.',
							sameAs: [
								'https://www.instagram.com/ugg_moscow',
								'https://t.me/ugg_moscow',
								'https://vk.com/ugg_moscow',
								'https://www.facebook.com/ugg_moscow',
								'https://www.tiktok.com/@ugg_moscow',
							],
							contactPoint: {
								'@type': 'ContactPoint',
								telephone: '+7 988 877-80-89',
								contactType: 'customer service',
								availableLanguage: ['Russian', 'English'],
								areaServed: ['RU', 'Москва', 'МСК'],
								contactOption: 'TollFree',
								hoursAvailable: {
									'@type': 'OpeningHoursSpecification',
									dayOfWeek: [
										'Monday',
										'Tuesday',
										'Wednesday',
										'Thursday',
										'Friday',
										'Saturday',
										'Sunday',
									],
									opens: '09:00',
									closes: '21:00',
								},
							},
							address: {
								'@type': 'PostalAddress',
								addressLocality: 'Москва',
								addressRegion: 'Москва',
								addressCountry: 'RU',
								streetAddress: 'ул. Тверская, 10',
								postalCode: '125009',
							},
						}),
					}}
				/>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'WebSite',
							name: 'UGG Москва - Купить угги в Москве от 8000₽',
							alternateName: 'Угги МСК',
							url: 'https://plgyugg.vercel.app',
							description: 'Интернет-магазин угги UGG в Москве. Цены от 8000₽',
							potentialAction: {
								'@type': 'SearchAction',
								target:
									'https://plgyugg.vercel.app/collections?search={search_term_string}',
								'query-input': 'required name=search_term_string',
							},
						}),
					}}
				/>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'LocalBusiness',
							'@id': 'https://plgyugg.vercel.app/#localbusiness',
							name: 'UGG Москва - Магазин угги',
							alternateName: 'Угги в Москве',
							description:
								'Купить угги UGG в Москве недорого. Качественная обувь UGG с доставкой по МСК. Цены от 8000₽.',
							image: 'https://plgyugg.vercel.app/logo.png',
							telephone: '+7 988 877-80-89',
							email: 'revaz.khubaev@mail.ru',
							url: 'https://plgyugg.vercel.app',
							address: {
								'@type': 'PostalAddress',
								addressCountry: 'RU',
								addressLocality: 'Москва',
								addressRegion: 'Москва',
								streetAddress: 'ул. Тверская, 10',
								postalCode: '125009',
							},
							geo: {
								'@type': 'GeoCoordinates',
								latitude: 55.7558,
								longitude: 37.6173,
							},
							areaServed: [
								{ '@type': 'City', name: 'Москва' },
								{ '@type': 'City', name: 'МСК' },
								{ '@type': 'Country', name: 'Россия' },
							],
							priceRange: '₽₽',
							currenciesAccepted: 'RUB',
							paymentAccepted:
								'Наличные, Банковские карты, Apple Pay, Google Pay, СБП',
							openingHoursSpecification: [
								{
									'@type': 'OpeningHoursSpecification',
									dayOfWeek: [
										'Monday',
										'Tuesday',
										'Wednesday',
										'Thursday',
										'Friday',
										'Saturday',
										'Sunday',
									],
									opens: '09:00',
									closes: '21:00',
								},
							],
							hasOfferCatalog: {
								'@type': 'OfferCatalog',
								name: 'Угги UGG',
								itemListElement: [
									{
										'@type': 'OfferCatalog',
										name: 'Женские угги',
										url: 'https://plgyugg.vercel.app/women',
									},
									{
										'@type': 'OfferCatalog',
										name: 'Мужские угги',
										url: 'https://plgyugg.vercel.app/men',
									},
								],
							},
						}),
					}}
				/>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'Store',
							name: 'UGG Москва - Интернет-магазин угги',
							image: 'https://plgyugg.vercel.app/logo.png',
							telephone: '+7 988 877-80-89',
							address: {
								'@type': 'PostalAddress',
								addressCountry: 'RU',
								addressLocality: 'Москва',
								streetAddress: 'ул. Тверская, 10',
								postalCode: '125009',
							},
							priceRange: '₽₽',
							openingHoursSpecification: [
								{
									'@type': 'OpeningHoursSpecification',
									dayOfWeek: [
										'Monday',
										'Tuesday',
										'Wednesday',
										'Thursday',
										'Friday',
										'Saturday',
										'Sunday',
									],
									opens: '09:00',
									closes: '21:00',
								},
							],
							url: 'https://plgyugg.vercel.app',
							paymentAccepted:
								'Наличные, кредитные карты, Apple Pay, Google Pay',
							hasMap: 'https://maps.google.com/?q=Москва,+ул.+Тверская,+10',
						}),
					}}
				/>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'ItemList',
							name: 'Популярные угги UGG в Москве',
							description:
								'Самые популярные модели угги UGG с доставкой по Москве',
							itemListElement: [
								{
									'@type': 'ListItem',
									position: 1,
									name: 'UGG Classic Mini',
									url: 'https://plgyugg.vercel.app/collections?collection=Classic+Mini',
								},
								{
									'@type': 'ListItem',
									position: 2,
									name: 'UGG Ultra Mini',
									url: 'https://plgyugg.vercel.app/collections?collection=Ultra+Mini',
								},
								{
									'@type': 'ListItem',
									position: 3,
									name: 'UGG Tazz',
									url: 'https://plgyugg.vercel.app/collections?collection=Tazz',
								},
								{
									'@type': 'ListItem',
									position: 4,
									name: 'UGG Tasman',
									url: 'https://plgyugg.vercel.app/collections?collection=Tasman',
								},
							],
						}),
					}}
				/>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'FAQPage',
							mainEntity: [
								{
									'@type': 'Question',
									name: 'Сколько стоят угги UGG в Москве?',
									acceptedAnswer: {
										'@type': 'Answer',
										text: 'Цены на угги UGG в нашем магазине начинаются от 8000₽. У нас представлен широкий ассортимент моделей по доступным ценам с бесплатной доставкой по Москве и МО.',
									},
								},
								{
									'@type': 'Question',
									name: 'Как быстро доставляют угги по Москве?',
									acceptedAnswer: {
										'@type': 'Answer',
										text: 'Бесплатная доставка по Москве и Московской области осуществляется в течение 1-3 дней. По России доставка занимает от 2 дней.',
									},
								},
								{
									'@type': 'Question',
									name: 'Какие модели угги UGG самые популярные?',
									acceptedAnswer: {
										'@type': 'Answer',
										text: 'Самые популярные модели: UGG Classic Mini, UGG Ultra Mini, UGG Tazz и UGG Tasman. Все модели доступны в различных цветах и размерах.',
									},
								},
								{
									'@type': 'Question',
									name: 'Есть ли гарантия на угги?',
									acceptedAnswer: {
										'@type': 'Answer',
										text: 'Да, на все угги предоставляется гарантия качества. Мы продаем только качественную обувь по доступным ценам.',
									},
								},
							],
						}),
					}}
				/>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'BreadcrumbList',
							itemListElement: [
								{
									'@type': 'ListItem',
									position: 1,
									name: 'Главная',
									item: 'https://plgyugg.vercel.app',
								},
							],
						}),
					}}
				/>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'OfferCatalog',
							name: 'Каталог угги UGG в Москве',
							description:
								'Полный каталог угги UGG с ценами от 8000₽. Женские и мужские модели.',
							itemListElement: [
								{
									'@type': 'Offer',
									itemOffered: {
										'@type': 'Product',
										name: 'Женские угги UGG',
										url: 'https://plgyugg.vercel.app/women',
									},
								},
								{
									'@type': 'Offer',
									itemOffered: {
										'@type': 'Product',
										name: 'Мужские угги UGG',
										url: 'https://plgyugg.vercel.app/men',
									},
								},
							],
						}),
					}}
				/>
				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'ShoeStore',
							name: 'UGG Москва',
							image: 'https://plgyugg.vercel.app/logo.png',
							'@id': 'https://plgyugg.vercel.app',
							url: 'https://plgyugg.vercel.app',
							telephone: '+7 988 877-80-89',
							priceRange: '₽₽',
							address: {
								'@type': 'PostalAddress',
								streetAddress: 'ул. Тверская, 10',
								addressLocality: 'Москва',
								postalCode: '125009',
								addressCountry: 'RU',
							},
							geo: {
								'@type': 'GeoCoordinates',
								latitude: 55.7558,
								longitude: 37.6173,
							},
							openingHoursSpecification: {
								'@type': 'OpeningHoursSpecification',
								dayOfWeek: [
									'Monday',
									'Tuesday',
									'Wednesday',
									'Thursday',
									'Friday',
									'Saturday',
									'Sunday',
								],
								opens: '09:00',
								closes: '21:00',
							},
						}),
					}}
				/>
				<link
					rel='alternate'
					hrefLang='ru-RU'
					href='https://plgyugg.vercel.app'
				/>
				<link rel='canonical' href='https://plgyugg.vercel.app' />
				<link rel='icon' href='/favicon.ico' sizes='32x32' />
				<link rel='icon' href='/logo.png' type='image/png' />
				<link rel='apple-touch-icon' href='/apple-icon-180.png' />
				<link rel='manifest' href='/manifest.json' />
				<meta name='theme-color' content='#000000' />
				<meta name='msapplication-TileColor' content='#000000' />
				<meta name='msapplication-config' content='/browserconfig.xml' />
				<meta name='mobile-web-app-capable' content='yes' />
				<meta name='apple-mobile-web-app-capable' content='yes' />
				<meta
					name='apple-mobile-web-app-status-bar-style'
					content='black-translucent'
				/>
				<meta name='apple-mobile-web-app-title' content='UGG МСК' />
				<meta property='og:image:width' content='1200' />
				<meta property='og:image:height' content='630' />
				<meta property='og:image:type' content='image/png' />
				<meta name='twitter:image:width' content='1200' />
				<meta name='twitter:image:height' content='630' />
				<meta name='geo.region' content='RU-MOW' />
				<meta name='geo.placename' content='Москва' />
				<meta name='geo.position' content='55.7558;37.6173' />
				<meta name='ICBM' content='55.7558, 37.6173' />
				<meta name='rating' content='general' />
				<meta name='distribution' content='global' />
				<meta name='revisit-after' content='1 days' />
				<meta httpEquiv='x-ua-compatible' content='ie=edge' />
				<meta name='HandheldFriendly' content='true' />
			</head>
			<body
				className={`${inter.variable} font-sans overflow-x-hidden antialiased`}
			>
				<Analytics />
				<CartProvider>{children}</CartProvider>
			</body>
		</html>
	)
}
