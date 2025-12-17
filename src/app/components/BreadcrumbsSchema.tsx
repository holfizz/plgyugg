'use client'

interface BreadcrumbItem {
	name: string
	url: string
	position: number
}

interface BreadcrumbsSchemaProps {
	items: BreadcrumbItem[]
}

/**
 * Компонент для генерации микроразметки хлебных крошек Schema.org
 * Используется для повышения SEO и улучшения отображения в поисковых системах
 */
export default function BreadcrumbsSchema({ items }: BreadcrumbsSchemaProps) {
	const breadcrumbData = {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: items.map(item => ({
			'@type': 'ListItem',
			position: item.position,
			item: {
				'@id': item.url,
				name: item.name,
			},
		})),
	}

	return (
		<script
			type='application/ld+json'
			dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
		/>
	)
}
