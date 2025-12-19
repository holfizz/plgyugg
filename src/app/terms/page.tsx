import Layout from '../components/Layout'

export const metadata = {
	title: 'Условия использования | Ugg Russia',
	description:
		'Условия использования интернет-магазина Ugg Russia. Правила покупки, доставки и возврата товаров.',
}

export default function TermsPage() {
	return (
		<Layout>
			<div className='min-h-screen bg-white'>
				{/* Header */}
				<section className='py-12 bg-white border-b border-gray-100'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<div className='text-center'>
							<h1 className='text-2xl md:text-3xl font-light mb-3 text-black uppercase tracking-wide'>
								Условия использования
							</h1>
							<p className='text-xs text-gray-600 uppercase tracking-wider'>
								Обновлено: 8 января 2025
							</p>
						</div>
					</div>
				</section>

				{/* Content */}
				<div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
					<div className='prose prose-sm max-w-none'>
						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								1. Общие положения
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Настоящие Условия использования регулируют отношения между
								пользователями и интернет-магазином Ugg Russia (далее —
								«Магазин»).
							</p>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Используя сайт и совершая покупки, вы соглашаетесь с настоящими
								Условиями.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								2. Оформление заказа
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Для оформления заказа необходимо:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Выбрать товар и добавить его в корзину</li>
								<li>Указать контактные данные</li>
								<li>
									Выбрать способ связи (Telegram, WhatsApp или обратный звонок)
								</li>
								<li>Подтвердить заказ</li>
							</ul>
							<p className='text-sm text-gray-700 leading-relaxed'>
								После оформления заказа с вами свяжется наш менеджер для
								подтверждения деталей.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								3. Цены и оплата
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Все цены на сайте указаны в рублях и включают НДС.
							</p>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Способы оплаты:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Наличными при получении</li>
								<li>Банковской картой</li>
								<li>Банковским переводом</li>
							</ul>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Магазин оставляет за собой право изменять цены без
								предварительного уведомления. Цена заказа фиксируется в момент
								его подтверждения.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								4. Доставка
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Условия доставки:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Бесплатная доставка по Москве и МО</li>
								<li>Доставка по России от 2 дней</li>
								<li>
									Стоимость доставки в регионы рассчитывается индивидуально
								</li>
							</ul>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Точные сроки и стоимость доставки уточняйте у менеджера при
								оформлении заказа.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								5. Возврат и обмен
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Вы можете вернуть или обменять товар в течение 14 дней с момента
								получения.
							</p>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Условия возврата:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Товар не был в употреблении</li>
								<li>Сохранены все ярлыки и упаковка</li>
								<li>Товар не имеет следов носки</li>
								<li>Наличие чека или подтверждения покупки</li>
							</ul>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Для оформления возврата свяжитесь с нами любым удобным способом.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								6. Гарантии качества
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Мы гарантируем:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Соответствие товара описанию на сайте</li>
								<li>Качественную упаковку</li>
								<li>Наличие всех необходимых документов</li>
							</ul>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								7. Ответственность
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Магазин не несет ответственности за:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Задержки доставки по вине транспортной компании</li>
								<li>Неправильно указанные контактные данные</li>
								<li>Повреждения товара после получения</li>
							</ul>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								8. Интеллектуальная собственность
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Все материалы сайта (тексты, изображения, логотипы) защищены
								авторским правом. Использование материалов без письменного
								разрешения запрещено.
							</p>
						</section>

						<section>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								9. Контакты
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								По всем вопросам обращайтесь:
							</p>
							<ul className='text-sm text-gray-700 space-y-2'>
								<li>Email: revaz.khubaev@mail.ru</li>
								<li>Telegram: @plgymanager</li>
								<li>WhatsApp: +7 988 877-80-89</li>
								<li>Телефон: +7 988 877-80-89</li>
							</ul>
						</section>
					</div>
				</div>
			</div>
		</Layout>
	)
}
