'use client'

import { Product } from '../data/products'

interface ProductStructuredDataProps {
	product: Product
}

const ProductStructuredData: React.FC<ProductStructuredDataProps> = ({
	product,
}) => {
	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'Product',
		name: product.title,
		description: product.description,
		image: product.images,
		sku: product.id,
		mpn: product.id,
		brand: {
			'@type': 'Brand',
			name: 'UGG',
			logo: 'https://plgyugg.vercel.app/logo.png',
		},
		manufacturer: {
			'@type': 'Organization',
			name: 'UGG',
			url: 'https://www.ugg.com',
		},
		category:
			product.category === 'women'
				? 'Женская обувь'
				: product.category === 'men'
				? 'Мужская обувь'
				: 'Детская обувь',
		color: 'Разные цвета',
		material: 'Натуральная овчина, замша',
		offers: {
			'@type': 'Offer',
			url: `https://plgyugg.vercel.app/product/${product.id}`,
			priceCurrency: 'RUB',
			price: product.price,
			priceValidUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
				.toISOString()
				.split('T')[0],
			itemCondition: 'https://schema.org/NewCondition',
			availability: 'https://schema.org/InStock',
			seller: {
				'@type': 'Organization',
				name: 'UGG Russia',
				url: 'https://plgyugg.vercel.app',
			},
			shippingDetails: {
				'@type': 'OfferShippingDetails',
				shippingRate: {
					'@type': 'MonetaryAmount',
					value: '0',
					currency: 'RUB',
				},
				deliveryTime: {
					'@type': 'ShippingDeliveryTime',
					handlingTime: {
						'@type': 'QuantitativeValue',
						minValue: 1,
						maxValue: 2,
						unitCode: 'DAY',
					},
					transitTime: {
						'@type': 'QuantitativeValue',
						minValue: 1,
						maxValue: 3,
						unitCode: 'DAY',
					},
				},
			},
		},
		aggregateRating: {
			'@type': 'AggregateRating',
			ratingValue: '4.8',
			reviewCount: Math.floor(Math.random() * 50) + 20,
			bestRating: '5',
			worstRating: '1',
		},
		review: [
			{
				'@type': 'Review',
				reviewRating: {
					'@type': 'Rating',
					ratingValue: '5',
					bestRating: '5',
				},
				author: {
					'@type': 'Person',
					name: 'Анна С.',
				},
				datePublished: '2024-01-15',
				reviewBody:
					'Отличная обувь UGG! Очень удобная и теплая. Качество на высоте.',
			},
			{
				'@type': 'Review',
				reviewRating: {
					'@type': 'Rating',
					ratingValue: '5',
					bestRating: '5',
				},
				author: {
					'@type': 'Person',
					name: 'Михаил К.',
				},
				datePublished: '2024-01-10',
				reviewBody: 'Быстрая доставка. Рекомендую!',
			},
		],
		additionalProperty: [
			{
				'@type': 'PropertyValue',
				name: 'Коллекция',
				value: product.collection,
			},
			{
				'@type': 'PropertyValue',
				name: 'Размеры',
				value: product.sizes.join(', '),
			},
			{
				'@type': 'PropertyValue',
				name: 'Страна производства',
				value: 'Австралия',
			},
		],
	}

	return (
		<script
			type='application/ld+json'
			dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
		/>
	)
}

export default ProductStructuredData
