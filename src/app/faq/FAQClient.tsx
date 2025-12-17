'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import Layout from '../components/Layout'

interface FAQItem {
	question: string
	answer: string
}

export default function FAQClient() {
	const [openIndex, setOpenIndex] = useState<number | null>(null)

	const faqs: FAQItem[] = [
		{
			question: 'Какие размеры UGG доступны?',
			answer:
				'У нас представлен полный размерный ряд: женские размеры от 34 до 42, мужские от 39 до 50, детские от 19 до 40. Все размеры указаны в российской (RU) и американской (USA) системах. Воспользуйтесь нашим калькулятором размеров для точного подбора.',
		},
		{
			question: 'Сколько стоит доставка?',
			answer:
				'Доставка по Москве и Московской области - бесплатная. Доставка по России осуществляется курьерскими службами, стоимость рассчитывается индивидуально в зависимости от региона. Обычно доставка занимает 2-5 рабочих дней.',
		},
		{
			question: 'Можно ли вернуть или обменять обувь?',
			answer:
				'Да, вы можете вернуть или обменять товар в течение 14 дней с момента получения, если обувь не была в носке и сохранен товарный вид. Возврат денежных средств производится в течение 10 рабочих дней.',
		},
		{
			question: 'Из чего сделаны UGG?',
			answer:
				'Оригинальные UGG изготавливаются из натуральной овчины высшего качества. Внутренняя часть - 100% натуральная шерсть мериноса, которая обеспечивает тепло зимой и прохладу летом. Подошва выполнена из прочной резины с отличным сцеплением.',
		},
		{
			question: 'Как ухаживать за обувью UGG?',
			answer:
				'Рекомендуется регулярная чистка мягкой щеткой, использование специальных средств для замши и овчины. Избегайте машинной стирки. Для защиты от влаги используйте водоотталкивающие спреи. Храните обувь в сухом месте при комнатной температуре.',
		},
		{
			question: 'Какие способы оплаты доступны?',
			answer:
				'Мы принимаем оплату наличными при получении, банковскими картами (Visa, MasterCard, МИР), электронными кошельками, а также банковским переводом. Оплата безопасна и защищена.',
		},
		{
			question: 'Как связаться с менеджером?',
			answer:
				'Вы можете связаться с нами через WhatsApp (+7 988 877-80-89) или Telegram. Наши менеджеры работают ежедневно с 10:00 до 22:00 по московскому времени и готовы ответить на все ваши вопросы.',
		},
		{
			question: 'Есть ли зимняя коллекция с мехом?',
			answer:
				'Да! У нас представлена полная зимняя коллекция UGG с натуральной овчиной. Все модели утеплены натуральным мехом мериноса и идеально подходят для холодного сезона, обеспечивая максимальный комфорт и тепло.',
		},
	]

	const toggleFAQ = (index: number) => {
		setOpenIndex(openIndex === index ? null : index)
	}

	// JSON-LD разметка для FAQ
	const faqSchema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map(faq => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faq.answer,
			},
		})),
	}

	return (
		<Layout>
			<div className='min-h-screen bg-white py-12'>
				<div className='max-w-4xl mx-auto px-4'>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						className='text-center mb-12'
					>
						<h1 className='text-4xl font-light mb-6 tracking-wide'>
							Часто задаваемые вопросы
						</h1>
						<p className='text-gray-600 max-w-2xl mx-auto leading-relaxed'>
							Здесь вы найдете ответы на самые популярные вопросы о покупке
							обуви UGG. Если не нашли ответ на свой вопрос, свяжитесь с нами!
						</p>
					</motion.div>

					<div className='space-y-4'>
						{faqs.map((faq, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.05 }}
								className='border border-gray-200 rounded-lg overflow-hidden'
							>
								<button
									onClick={() => toggleFAQ(index)}
									className='w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors'
								>
									<span className='font-medium text-lg pr-4'>
										{faq.question}
									</span>
									<svg
										className={`w-5 h-5 transform transition-transform flex-shrink-0 ${
											openIndex === index ? 'rotate-180' : ''
										}`}
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M19 9l-7 7-7-7'
										/>
									</svg>
								</button>
								{openIndex === index && (
									<motion.div
										initial={{ height: 0, opacity: 0 }}
										animate={{ height: 'auto', opacity: 1 }}
										exit={{ height: 0, opacity: 0 }}
										className='px-6 pb-4'
									>
										<p className='text-gray-600 leading-relaxed'>
											{faq.answer}
										</p>
									</motion.div>
								)}
							</motion.div>
						))}
					</div>

					<div className='mt-12 bg-black text-white rounded-lg p-8 text-center'>
						<h2 className='text-2xl font-light mb-4'>
							Не нашли ответ на свой вопрос?
						</h2>
						<p className='text-gray-300 mb-6'>
							Наши менеджеры с радостью помогут вам!
						</p>
						<div className='flex flex-col sm:flex-row gap-4 justify-center'>
							<a
								href='https://t.me/lllovaaa'
								target='_blank'
								rel='noopener noreferrer'
								className='inline-block py-3 px-6 bg-white text-black text-sm uppercase tracking-widest hover:bg-gray-100 transition-all duration-300'
							>
								Написать в Telegram
							</a>
							<a
								href='https://wa.me/79888778089'
								target='_blank'
								rel='noopener noreferrer'
								className='inline-block py-3 px-6 border-2 border-white text-white text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300'
							>
								Написать в WhatsApp
							</a>
						</div>
					</div>

					<div className='text-center mt-12'>
						<Link
							href='/'
							className='inline-block py-3 px-6 bg-gray-100 text-black text-sm uppercase tracking-widest hover:bg-gray-200 transition-all duration-300'
						>
							← Вернуться на главную
						</Link>
					</div>
				</div>
			</div>

			{/* Structured Data */}
			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
			/>
		</Layout>
	)
}
