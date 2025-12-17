'use client'

import Head from 'next/head'

interface SEOHeadProps {
	title: string
	description: string
	keywords?: string
	canonicalUrl?: string
	ogImage?: string
	ogType?: 'website' | 'product' | 'article'
	productData?: {
		price: number
		currency: string
		availability: 'in stock' | 'out of stock'
		brand: string
		category: string
	}
	breadcrumbs?: Array<{
		name: string
		url: string
	}>
}

const SEOHead: React.FC<SEOHeadProps> = ({
	title,
	description,
	keywords,
	canonicalUrl,
	ogImage = 'https://plgyugg.vercel.app/logo.png',
	ogType = 'website',
	productData,
	breadcrumbs = [],
}) => {
	const fullTitle = title.includes('UGG') ? title : `${title} | UGG Russia`
	const fullDescription =
		description.length > 160
			? description.substring(0, 157) + '...'
			: description

	// Генерация JSON-LD разметки
	const generateJsonLd = () => {
		const schemas = []

		// Основная организация
		schemas.push({
			'@context': 'https://schema.org',
			'@type': 'Organization',
			name: 'UGG Russia',
			url: 'https://plgyugg.vercel.app',
			logo: 'https://plgyugg.vercel.app/logo.png',
			description:
				'Официальный представитель UGG в России. Оригинальная австралийская обувь премиум класса с натуральной овчиной.',
			address: {
				'@type': 'PostalAddress',
				addressCountry: 'RU',
				addressLocality: 'Москва',
			},
			contactPoint: {
				'@type': 'ContactPoint',
				telephone: '+7-988-877-80-89',
				contactType: 'customer service',
				availableLanguage: ['Russian', 'English'],
				areaServed: 'RU',
			},
			sameAs: ['https://t.me/+79888778089', 'https://wa.me/79888778089'],
			founder: {
				'@type': 'Organization',
				name: 'UGG',
			},
		})

		// WebSite разметка
		schemas.push({
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			name: 'UGG Russia',
			url: 'https://plgyugg.vercel.app',
			description:
				'Купить оригинальные UGG в России. Австралийские угги и ботинки премиум класса с натуральной овчиной и доставкой по всей стране.',
			potentialAction: {
				'@type': 'SearchAction',
				target: 'https://plgyugg.vercel.app/search?q={search_term_string}',
				'query-input': 'required name=search_term_string',
			},
			publisher: {
				'@type': 'Organization',
				name: 'UGG Russia',
			},
		})

		// Breadcrumbs разметка
		if (breadcrumbs.length > 0) {
			schemas.push({
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: breadcrumbs.map((crumb, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					name: crumb.name,
					item: crumb.url,
				})),
			})
		}

		// Product разметка
		if (productData) {
			schemas.push({
				'@context': 'https://schema.org',
				'@type': 'Product',
				name: title,
				description: description,
				image: ogImage,
				brand: {
					'@type': 'Brand',
					name: productData.brand,
				},
				category: productData.category,
				offers: {
					'@type': 'Offer',
					url: canonicalUrl,
					priceCurrency: productData.currency,
					price: productData.price,
					availability:
						productData.availability === 'in stock'
							? 'https://schema.org/InStock'
							: 'https://schema.org/OutOfStock',
					seller: {
						'@type': 'Organization',
						name: 'UGG Russia',
					},
					priceValidUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
						.toISOString()
						.split('T')[0],
				},
				aggregateRating: {
					'@type': 'AggregateRating',
					ratingValue: '4.8',
					reviewCount: '127',
					bestRating: '5',
					worstRating: '1',
				},
			})
		}

		return schemas
	}

	return (
		<Head>
			{/* Основные метатеги */}
			<title>{fullTitle}</title>
			<meta name='description' content={fullDescription} />
			{keywords && <meta name='keywords' content={keywords} />}
			<meta
				name='robots'
				content='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
			/>
			<meta name='googlebot' content='index, follow' />
			<meta name='bingbot' content='index, follow' />
			<meta name='yandex' content='index, follow' />

			{/* Canonical URL */}
			{canonicalUrl && <link rel='canonical' href={canonicalUrl} />}

			{/* Open Graph */}
			<meta property='og:title' content={fullTitle} />
			<meta property='og:description' content={fullDescription} />
			<meta property='og:type' content={ogType} />
			<meta property='og:url' content={canonicalUrl} />
			<meta property='og:image' content={ogImage} />
			<meta property='og:image:width' content='1200' />
			<meta property='og:image:height' content='630' />
			<meta property='og:site_name' content='UGG Russia' />
			<meta property='og:locale' content='ru_RU' />

			{/* Twitter Card */}
			<meta name='twitter:card' content='summary_large_image' />
			<meta name='twitter:title' content={fullTitle} />
			<meta name='twitter:description' content={fullDescription} />
			<meta name='twitter:image' content={ogImage} />

			{/* Дополнительные метатеги */}
			<meta name='author' content='UGG Russia' />
			<meta name='copyright' content='UGG Russia' />
			<meta name='language' content='Russian' />
			<meta name='geo.region' content='RU' />
			<meta name='geo.placename' content='Москва' />
			<meta name='geo.position' content='55.7558;37.6176' />
			<meta name='ICBM' content='55.7558, 37.6176' />

			{/* Мобильная оптимизация */}
			<meta
				name='viewport'
				content='width=device-width, initial-scale=1.0, maximum-scale=5.0'
			/>
			<meta name='format-detection' content='telephone=yes' />
			<meta name='mobile-web-app-capable' content='yes' />
			<meta name='apple-mobile-web-app-capable' content='yes' />
			<meta
				name='apple-mobile-web-app-status-bar-style'
				content='black-translucent'
			/>

			{/* Preconnect для производительности */}
			<link rel='preconnect' href='https://res.cloudinary.com' />
			<link rel='preconnect' href='https://fonts.googleapis.com' />
			<link rel='dns-prefetch' href='https://res.cloudinary.com' />

			{/* JSON-LD разметка */}
			{generateJsonLd().map((schema, index) => (
				<script
					key={index}
					type='application/ld+json'
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				/>
			))}

			{/* Hreflang для мультиязычности */}
			<link rel='alternate' hrefLang='ru' href={canonicalUrl} />
			<link rel='alternate' hrefLang='x-default' href={canonicalUrl} />
		</Head>
	)
}

export default SEOHead
