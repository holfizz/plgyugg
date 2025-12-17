import type { Metadata } from 'next'
import { products } from '../../data/products'

type Props = {
	params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { id } = await params
	const product = products.find(p => p.id === id)

	if (!product) {
		return {
			title: 'Товар не найден | UGG Москва',
			description: 'К сожалению, данный товар не найден в нашем каталоге.',
		}
	}

	const categoryText =
		product.category === 'women'
			? 'женские'
			: product.category === 'men'
			? 'мужские'
			: 'детские'

	const title = `Купить ${
		product.title
	} в Москве недорого | ${categoryText} угги UGG ${product.price.toLocaleString()}₽`
	const description = `${
		product.title
	} ✓ Купить ${categoryText} угги UGG в Москве недорого ✓ Цена ${product.price.toLocaleString()}₽ ✓ Коллекция ${
		product.collection
	} ✓ Размеры: ${product.sizes.join(
		', '
	)} ✓ Бесплатная доставка по МСК и МО ✓ Качественные угги по доступной цене`

	return {
		title,
		description,
		keywords: `${product.title}, купить ${product.title}, ${product.title} москва, ${product.title} цена, ${product.collection}, угги ${product.collection}, ugg ${product.collection}, ${categoryText} угги, угги купить москва, ugg москва, угги мск`,
		openGraph: {
			title: `Купить ${product.title} недорого | UGG Москва`,
			description: `${
				product.title
			} - ${categoryText} угги UGG. Цена ${product.price.toLocaleString()}₽. Качественные угги с бесплатной доставкой по Москве!`,
			url: `https://plgyugg.vercel.app/product/${id}`,
			siteName: 'UGG Москва',
			images: product.images[0]
				? [
						{
							url: product.images[0].startsWith('http')
								? product.images[0]
								: `https://plgyugg.vercel.app${product.images[0]}`,
							width: 1200,
							height: 1200,
							alt: `${product.title} - купить в Москве недорого`,
						},
				  ]
				: [],
			locale: 'ru_RU',
			type: 'website',
		},
		twitter: {
			card: 'summary_large_image',
			title: `${product.title} | UGG Москва`,
			description: `Купить ${
				product.title
			} в Москве. Цена ${product.price.toLocaleString()}₽. Бесплатная доставка!`,
			images: product.images[0]
				? [
						product.images[0].startsWith('http')
							? product.images[0]
							: `https://plgyugg.vercel.app${product.images[0]}`,
				  ]
				: [],
		},
		alternates: {
			canonical: `/product/${id}`,
		},
	}
}

export default function ProductLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return <>{children}</>
}
