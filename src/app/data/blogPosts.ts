export interface BlogPost {
	slug: string
	title: string
	excerpt: string
	content: string
	image: string
	date: string
	author: string
	category: string
	tags: string[]
	readTime: string
}

export const blogPosts: BlogPost[] = [
	{
		slug: 'ugg-original-vs-fake',
		title: 'Как отличить оригинальные UGG от подделки',
		excerpt:
			'Подробный гид по определению подлинности обуви UGG. Узнайте все признаки оригинала и защитите себя от подделок.',
		image: '/images/Ugg_Classic_Ultra_Mini_Black.jpg',
		date: '2025-01-08',
		author: 'UGG Russia',
		category: 'Гид по покупке',
		tags: ['оригинал', 'подделка', 'проверка', 'ugg', 'качество'],
		readTime: '6 мин',
		content: `Полное руководство по проверке подлинности UGG...`,
	},
	{
		slug: 'gde-kupit-ugg-v-rossii',
		title: 'Где купить оригинальные UGG в России в 2025 году',
		excerpt:
			'Актуальный список проверенных мест для покупки оригинальных UGG в России. Официальные магазины, онлайн-площадки и советы по выбору.',
		image: '/images/Ugg_Classic_Mini_II_Chestnut.jpg',
		date: '2025-01-07',
		author: 'UGG Russia',
		category: 'Покупка',
		tags: ['купить', 'россия', 'магазины', 'онлайн', 'доставка'],
		readTime: '5 мин',
		content: `Где купить оригинальные UGG в России...`,
	},
	{
		slug: 'luchshie-modeli-ugg-2025',
		title: 'ТОП-10 моделей UGG 2025: что выбрать',
		excerpt:
			'Обзор самых популярных и стильных моделей UGG в 2025 году. Classic Mini, Ultra Mini, Tazz Platform и другие культовые модели с описанием и фото.',
		image: '/images/Ugg_Tazz_Platform_Chestnut.jpg',
		date: '2025-01-06',
		author: 'UGG Russia',
		category: 'Обзоры',
		tags: ['модели', 'обзор', 'classic-mini', 'ultra-mini', 'коллекция'],
		readTime: '8 мин',
		content: `ТОП-10 моделей UGG 2025...`,
	},
	{
		slug: 'ugg-s-mehom-zimnyaya-kollektsiya',
		title: 'UGG с натуральной овчиной: зимняя коллекция 2025',
		excerpt:
			'Полный обзор зимней коллекции UGG с натуральной овчиной. Особенности, преимущества и советы по выбору утепленных моделей.',
		image: '/images/Ugg_Classic_Short_II_Black.jpg',
		date: '2025-01-05',
		author: 'UGG Russia',
		category: 'Коллекции',
		tags: ['зима', 'овчина', 'утепленные', 'коллекция', 'новинки'],
		readTime: '7 мин',
		content: `Зимняя коллекция UGG с натуральной овчиной...`,
	},
	{
		slug: 'kak-vybrat-razmer-ugg',
		title: 'Как правильно выбрать размер UGG: таблица размеров',
		excerpt:
			'Подробное руководство по выбору идеального размера обуви UGG. Таблица соответствия размеров EU, US, RU и советы по примерке.',
		image: '/images/Ugg_Neumel_Platform_Chelsea_Chestnut.jpg',
		date: '2025-01-04',
		author: 'UGG Russia',
		category: 'Гид по покупке',
		tags: ['размеры', 'таблица', 'примерка', 'советы'],
		readTime: '5 мин',
		content: `Как правильно выбрать размер UGG...`,
	},
	{
		slug: 'ugg-tsena-pochemu-tak-dorogo',
		title: 'Почему UGG такие дорогие: разбор цены',
		excerpt:
			'Подробный анализ стоимости обуви UGG. Что влияет на цену, почему они стоят своих денег и стоит ли покупать.',
		image: '/images/Ugg_Tasman_Slipper_Chestnut.jpg',
		date: '2025-01-03',
		author: 'UGG Russia',
		category: 'О бренде',
		tags: ['цена', 'стоимость', 'качество', 'австралия', 'премиум'],
		readTime: '6 мин',
		content: `Почему UGG такие дорогие...`,
	},
	{
		slug: 's-chem-nosit-ugg-zhenskiye',
		title: 'С чем носить женские UGG: 20 стильных образов',
		excerpt:
			'Гид по стилю: как сочетать женские UGG с разной одеждой. Идеи образов на каждый день, для работы и особых случаев.',
		image: '/images/Ugg_Classic_Ultra_Mini_Platform_Chestnut.jpg',
		date: '2025-01-02',
		author: 'UGG Russia',
		category: 'Стиль',
		tags: ['стиль', 'образы', 'женские', 'мода', 'сочетания'],
		readTime: '9 мин',
		content: `С чем носить женские UGG...`,
	},
	{
		slug: 'uhod-za-ugg-kak-chistit',
		title: 'Уход за UGG: как правильно чистить и хранить',
		excerpt:
			'Полное руководство по уходу за обувью UGG. Как чистить замшу и овчину, правильно хранить и продлить срок службы обуви.',
		image: '/images/Ugg_Bailey_Button_II_Chestnut.jpg',
		date: '2025-01-01',
		author: 'UGG Russia',
		category: 'Уход',
		tags: ['уход', 'чистка', 'хранение', 'советы', 'обувь'],
		readTime: '7 мин',
		content: `Уход за UGG: полное руководство...`,
	},
]
