export interface CategoryMen {
	id: string
	name: string
	nameEn: string
	image: string
	keywords: string[]
	excludeKeywords?: string[]
	priority: number
}

export const categoriesMen: CategoryMen[] = [
	{
		id: 'all',
		name: 'ВСЕ',
		nameEn: 'All',
		image: '',
		keywords: [],
		priority: 0,
	},
	{
		id: 'hybrid',
		name: 'СЕРИЯ HYBRID',
		nameEn: 'Hybrid',
		image: '/caregories/hybrid.webp',
		keywords: ['hybrid'],
		priority: 11,
	},
	{
		id: 'lace-up',
		name: 'LACE-UP / PULL-ON',
		nameEn: 'Lace-Up',
		image: '/categories_men/laceup.webp',
		keywords: [
			'Classic Mini Lace-up Weather Dune',
			'Classic Mini Lace-up Chestnut Whitecap',
			'Classic Short Pull-On Black',
			'Classic Short Pull-On Chestnut',
			'Classic Mini Lace-up Weather Chestnut',
			'Classic Mini Lace-up Weather Black',
		],
		priority: 10,
	},
	{
		id: 'sneakers',
		name: 'КРОССОВКИ',
		nameEn: 'Sneakers',
		image: '/categories_men/shoes.webp',
		keywords: [
			'Lowmel Sneaker Green',
			'Lowmel Sneaker Chestnut',
			'Lowmel Sneaker Lo Black',
			'Lowmel Sneaker Lo Dark Green',
			'Lowmel Sneaker Lo Campfire',
			'Lowmel Low Sneakers Chestnut',
			'Heritage Utility Sneaker Moss Green',
			'Lowmel Sneaker Black',
		],
		priority: 12,
	},
	{
		id: 'slippers',
		name: 'СЛИПОНЫ',
		nameEn: 'Slip-Ons',
		image: '/categories_men/slippons.webp',
		keywords: [
			'Hayden Slip On Hickory',
			'Hayden Slip On Chestnut',
			'Hayden Slip On Black',
			'Tasman Lug Black',
			'Tasman Lug Chestnut',
			'Palace X Ugg Mens Tasman Slipper Chestnut',
			'Stitch Slip On Chocolate',
			'Stitch Slip On Black',
			'Slippers Flex Grey',
			'Slippers Flex Leather Black',
			'Slippers Flex Khaki',
			'Slippers Flex Chestnut',
			'Slippers Flex Black',
		],
		excludeKeywords: ['hybrid'],
		priority: 9,
	},
	{
		id: 'boots',
		name: 'БОТИНКИ',
		nameEn: 'Boots',
		image: '/categories_men/boots_men.webp',
		keywords: [
			'Hayden Moc Chukka',
			'Neumel FT Moss',
			'Chelsea Crafted',
			'Neumel Gentleman',
			'Burleigh Chelsea',
			'Burleigh Chukka',
			'Neumel Minimal',
			'Neumel High',
			'Neumel Chelsea',
			'Neumel Flex',
			'Neumel Snapback',
			'Neumel Cappuccino',
			'Neumel Leather',
			'Neumel Black',
			'Neumel Grey',
			'Neumel Chestnut',
			'Hannen TL',
			'Neumel Nova',
			'Capulin',
		],
		excludeKeywords: ['hybrid', 'classic'],
		priority: 8,
	},
	{
		id: 'classic',
		name: 'КЛАССИКА',
		nameEn: 'Classic',
		image: '/categories_men/classic.webp',
		keywords: [
			'Classic Mini Gtx Boot',
			'Classic Ultra Mini Zip Boot',
			'Classic Mini Star Wars',
			'Classic Short Metallic',
			'Classic Short II',
			'Classic Ultra Mini Chestnut',
			'Classic Ultra Mini Black',
			'Classic Ultra Mini Leather Black',
			'Classic Ultra Mini Grey',
			'Classic Mini II',
			'Classic Mini Leather Black',
			'Classic Mini Metallic',
		],
		excludeKeywords: ['hybrid', 'lace-up', 'pull-on', 'zip'],
		priority: 9,
	},
	{
		id: 'with-zipper',
		name: 'С МОЛНИЕЙ',
		nameEn: 'With Zipper',
		image: '/categories_men/lightning.webp',
		keywords: [
			'Classic Ultra Mini Zip Boot',
			'Classic Short Zip',
			'Classic Mini Zip',
			'Classic Mini Double Zip',
		],
		priority: 10,
	},
	{
		id: 'slippers-home',
		name: 'ТАПОЧКИ',
		nameEn: 'Slippers',
		image: '/categories_men/slippers_men.webp',
		keywords: [
			'Tasman Slip-On Black Tnl',
			'Scuff Slipper',
			'Slippers Scufette',
		],
		priority: 8,
	},
	{
		id: 'moccasins',
		name: 'МОКАСИНЫ',
		nameEn: 'Moccasins',
		image: '/categories_men/mocasins.webp',
		keywords: ['Ascot'],
		priority: 8,
	},
]

// Функция для определения категории мужского товара
export function getProductCategoriesMen(productTitle: string): string[] {
	const titleLower = productTitle.toLowerCase()
	const matchedCategories: Array<{ id: string; priority: number }> = []

	categoriesMen.forEach(category => {
		if (category.id === 'all') return

		const matches = category.keywords.some(keyword => {
			const regex = new RegExp(keyword, 'i')
			return regex.test(titleLower)
		})

		// Проверяем исключения
		if (matches && category.excludeKeywords) {
			const hasExcluded = category.excludeKeywords.some(excludeKeyword => {
				const excludeRegex = new RegExp(excludeKeyword, 'i')
				return excludeRegex.test(titleLower)
			})
			if (hasExcluded) return
		}

		if (matches) {
			matchedCategories.push({
				id: category.id,
				priority: category.priority,
			})
		}
	})

	if (matchedCategories.length === 0) return []

	matchedCategories.sort((a, b) => b.priority - a.priority)
	return [matchedCategories[0].id]
}
