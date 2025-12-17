import { Metadata } from 'next'
import FAQClient from './FAQClient'

export const metadata: Metadata = {
	title: 'Часто задаваемые вопросы | Golden Goose Russia',
	description:
		'Ответы на часто задаваемые вопросы о покупке обуви Golden Goose: доставка, оплата, размеры, гарантия, уход за обувью. Официальный дилер в России.',
	alternates: {
		canonical: 'https://ggoose.vercel.app/faq',
	},
}

export default function FAQPage() {
	return <FAQClient />
}
