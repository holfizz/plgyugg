import Layout from '../components/Layout'

export const metadata = {
	title: 'Политика использования Cookies | UGG Russia',
	description:
		'Политика использования cookies на сайте UGG Russia. Информация о типах cookies и их использовании.',
}

export default function CookiesPage() {
	return (
		<Layout>
			<div className='min-h-screen bg-white'>
				{/* Header */}
				<section className='py-12 bg-white border-b border-gray-100'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<div className='text-center'>
							<h1 className='text-2xl md:text-3xl font-light mb-3 text-black uppercase tracking-wide'>
								Политика использования Cookies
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
								1. Что такое Cookies
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Cookies — это небольшие текстовые файлы, которые сохраняются на
								вашем устройстве при посещении сайта. Они помогают сайту
								запоминать информацию о вашем визите.
							</p>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Cookies не содержат вирусов и не могут получить доступ к
								информации на вашем компьютере.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								2. Какие Cookies мы используем
							</h2>

							<div className='mb-6'>
								<h3 className='text-base font-normal uppercase tracking-wide mb-3 text-black'>
									Необходимые Cookies
								</h3>
								<p className='text-sm text-gray-700 leading-relaxed mb-2'>
									Эти cookies необходимы для работы сайта и не могут быть
									отключены:
								</p>
								<ul className='list-disc list-inside text-sm text-gray-700 space-y-2'>
									<li>Сохранение товаров в корзине</li>
									<li>Запоминание выбранных настроек</li>
									<li>Обеспечение безопасности</li>
								</ul>
							</div>

							<div className='mb-6'>
								<h3 className='text-base font-normal uppercase tracking-wide mb-3 text-black'>
									Функциональные Cookies
								</h3>
								<p className='text-sm text-gray-700 leading-relaxed mb-2'>
									Эти cookies улучшают функциональность сайта:
								</p>
								<ul className='list-disc list-inside text-sm text-gray-700 space-y-2'>
									<li>Запоминание предпочтений пользователя</li>
									<li>Сохранение языковых настроек</li>
									<li>Персонализация контента</li>
								</ul>
							</div>

							<div className='mb-6'>
								<h3 className='text-base font-normal uppercase tracking-wide mb-3 text-black'>
									Аналитические Cookies
								</h3>
								<p className='text-sm text-gray-700 leading-relaxed mb-2'>
									Эти cookies помогают нам понять, как посетители используют
									сайт:
								</p>
								<ul className='list-disc list-inside text-sm text-gray-700 space-y-2'>
									<li>Анализ посещаемости страниц</li>
									<li>Отслеживание источников трафика</li>
									<li>Улучшение пользовательского опыта</li>
								</ul>
							</div>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								3. Сторонние Cookies
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Мы можем использовать сервисы третьих сторон, которые также
								устанавливают cookies:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2 mb-4'>
								<li>Google Analytics — для анализа посещаемости</li>
								<li>Cloudinary — для оптимизации изображений</li>
								<li>Социальные сети — для интеграции виджетов</li>
							</ul>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								4. Управление Cookies
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Вы можете управлять cookies через настройки вашего браузера:
							</p>

							<div className='space-y-4 mb-6'>
								<div>
									<h4 className='text-sm font-medium text-black mb-2'>
										Google Chrome
									</h4>
									<p className='text-sm text-gray-700'>
										Настройки → Конфиденциальность и безопасность → Файлы cookie
									</p>
								</div>
								<div>
									<h4 className='text-sm font-medium text-black mb-2'>
										Mozilla Firefox
									</h4>
									<p className='text-sm text-gray-700'>
										Настройки → Приватность и защита → Куки и данные сайтов
									</p>
								</div>
								<div>
									<h4 className='text-sm font-medium text-black mb-2'>
										Safari
									</h4>
									<p className='text-sm text-gray-700'>
										Настройки → Конфиденциальность → Управление данными
										веб-сайтов
									</p>
								</div>
							</div>

							<p className='text-sm text-gray-700 leading-relaxed bg-stone-50 p-4'>
								⚠️ Обратите внимание: отключение cookies может повлиять на
								функциональность сайта. Некоторые функции могут работать
								некорректно или быть недоступны.
							</p>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								5. Срок хранения Cookies
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Различные типы cookies хранятся разное время:
							</p>
							<ul className='list-disc list-inside text-sm text-gray-700 space-y-2'>
								<li>
									<strong>Сессионные cookies</strong> — удаляются при закрытии
									браузера
								</li>
								<li>
									<strong>Постоянные cookies</strong> — хранятся от нескольких
									дней до года
								</li>
							</ul>
						</section>

						<section className='mb-12'>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								6. Изменения в политике
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed'>
								Мы можем обновлять эту политику время от времени. Актуальная
								версия всегда доступна на этой странице. Дата последнего
								обновления указана вверху страницы.
							</p>
						</section>

						<section>
							<h2 className='text-lg font-light uppercase tracking-wide mb-4 pb-3 border-b border-gray-200'>
								7. Контакты
							</h2>
							<p className='text-sm text-gray-700 leading-relaxed mb-4'>
								Если у вас есть вопросы о нашей политике использования cookies,
								свяжитесь с нами:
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
