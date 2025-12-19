import Layout from '../components/Layout'

export const metadata = {
	title: 'Политика конфиденциальности | Golden Goose Russia',
	description:
		'Политика конфиденциальности интернет-магазина Golden Goose Russia. Информация о сборе, использовании и защите персональных данных.',
}

export default function PrivacyPage() {
	return (
		<Layout>
			<div className='min-h-screen bg-white'>
				{/* Header */}
				<section className='py-12 bg-white border-b border-gray-100'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<div className='text-center'>
							<h1 className='text-2xl md:text-3xl font-light mb-3 text-black uppercase tracking-wide'>
								Политика конфиденциальности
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
								Настоящая Политика конфиденциальности определяет порядок
								обработки и защиты персональных данных пользователей сайта
								Golden Goose Russia (далее — «Сайт»).
							</p>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Используя Сайт, вы соглашаетесь с условиями настоящей Политики
								конфиденциальности. Если вы не согласны с условиями, пожалуйста,
								не используйте Сайт.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								2. Какие данные мы собираем
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Мы можем собирать следующую информацию:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Имя и контактные данные (телефон, email)</li>
								<li>Информация о заказах и предпочтениях</li>
								<li>Данные об использовании сайта (cookies, IP-адрес)</li>
								<li>
									Информация, предоставленная при обращении в службу поддержки
								</li>
							</ul>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								3. Как мы используем данные
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Собранная информация используется для:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Обработки и выполнения заказов</li>
								<li>Связи с клиентами по вопросам заказов</li>
								<li>Улучшения качества обслуживания</li>
								<li>
									Отправки информации о новинках и акциях (с вашего согласия)
								</li>
								<li>Анализа использования сайта</li>
							</ul>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								4. Защита данных
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Мы принимаем необходимые меры для защиты ваших персональных
								данных от несанкционированного доступа, изменения, раскрытия или
								уничтожения.
							</p>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Доступ к персональным данным имеют только уполномоченные
								сотрудники, которые обязаны соблюдать конфиденциальность.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								5. Передача данных третьим лицам
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Мы не продаем и не передаем ваши персональные данные третьим
								лицам, за исключением:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Служб доставки (для выполнения заказов)</li>
								<li>Платежных систем (для обработки платежей)</li>
								<li>Случаев, предусмотренных законодательством</li>
							</ul>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								6. Ваши права
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Вы имеете право:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Получать информацию о ваших персональных данных</li>
								<li>Требовать исправления неточных данных</li>
								<li>Требовать удаления ваших данных</li>
								<li>Отозвать согласие на обработку данных</li>
								<li>Отказаться от получения рекламных рассылок</li>
							</ul>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								7. Cookies
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Мы используем cookies для улучшения работы сайта и анализа его
								использования. Подробнее о cookies читайте в нашей{' '}
								<a
									href='/cookies'
									className='text-black underline hover:opacity-60'
								>
									Политике cookies
								</a>
								.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								8. Изменения в политике
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Мы оставляем за собой право вносить изменения в настоящую
								Политику конфиденциальности. Актуальная версия всегда доступна
								на этой странице.
							</p>
						</section>

						<section>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								9. Контакты
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								По вопросам, связанным с обработкой персональных данных,
								обращайтесь:
							</p>
							<ul className='text-sm text-gray-700 space-y-2'>
								<li>Email: revaz.khubaev@mail.ru</li>
								<li>Telegram: @plgymanager</li>
								<li>Телефон: +7 988 877-80-89</li>
							</ul>
						</section>
					</div>
				</div>
			</div>
		</Layout>
	)
}
