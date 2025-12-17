import Link from 'next/link'
import Layout from '../components/Layout'

export const metadata = {
	title: 'О бренде UGG - История австралийской обуви | UGG Russia',
	description:
		'История бренда UGG: от австралийских пляжей до мировой известности. Узнайте о философии комфорта, качестве материалов и легендарных моделях UGG.',
	keywords:
		'UGG история, о бренде UGG, австралийская обувь, UGG Australia, овчина, натуральные материалы, комфортная обувь',
}

export default function AboutPage() {
	return (
		<Layout>
			<div className='container mx-auto px-4 pt-20 pb-24'>
				<h1 className='text-3xl md:text-4xl font-bold mb-12 text-center uppercase tracking-wide'>
					О БРЕНДЕ UGG
				</h1>

				<div className='grid grid-cols-1 md:grid-cols-2 gap-12 mb-20'>
					<div className='relative h-[500px]'>
						<img
							src='/images/Women.jpeg'
							alt='История UGG'
							className='w-full h-full object-cover rounded-lg'
						/>
					</div>
					<div>
						<h2 className='text-2xl font-bold mb-6 uppercase tracking-wide'>
							АВСТРАЛИЙСКАЯ ИСТОРИЯ
						</h2>
						<p className='text-gray-700 mb-4 leading-relaxed'>
							История UGG началась в 1978 году, когда австралийский серфер
							Брайан Смит привез несколько пар овчинных ботинок в Калифорнию.
							Эти ботинки, традиционно носимые австралийскими серферами для
							согрева ног после холодной воды, быстро завоевали популярность на
							пляжах Южной Калифорнии.
						</p>
						<p className='text-gray-700 leading-relaxed'>
							Название &quot;UGG&quot; происходит от австралийского сленгового
							слова &quot;ugly&quot; (уродливый), что изначально описывало
							простой, функциональный дизайн этих ботинок. Однако именно эта
							простота и непревзойденный комфорт сделали UGG культовым брендом.
						</p>
					</div>
				</div>

				<div className='grid grid-cols-1 md:grid-cols-2 gap-12 mb-20'>
					<div className='order-2 md:order-1'>
						<h2 className='text-2xl font-bold mb-6 uppercase tracking-wide'>
							ФИЛОСОФИЯ КОМФОРТА
						</h2>
						<p className='text-gray-700 mb-4 leading-relaxed'>
							Философия UGG основана на принципе абсолютного комфорта и
							использования натуральных материалов. Бренд создает обувь, которая
							дарит ощущение уюта и тепла, независимо от погоды и обстоятельств.
						</p>
						<p className='text-gray-700 leading-relaxed'>
							Каждая пара UGG изготавливается из высококачественной овчины,
							которая естественным образом регулирует температуру, отводит влагу
							и обеспечивает непревзойденную мягкость. Это обувь, созданная для
							людей, которые ценят комфорт и качество.
						</p>
					</div>
					<div className='relative h-[500px] order-1 md:order-2'>
						<img
							src='/images/Men.jpeg'
							alt='Философия UGG'
							className='w-full h-full object-cover rounded-lg'
						/>
					</div>
				</div>

				<div className='mb-20'>
					<h2 className='text-2xl font-bold mb-6 text-center uppercase tracking-wide'>
						КАЧЕСТВО И МАТЕРИАЛЫ
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
						<div className='bg-stone-50 p-6 rounded-lg'>
							<h3 className='text-xl font-bold mb-4 uppercase tracking-wide'>
								НАТУРАЛЬНАЯ ОВЧИНА
							</h3>
							<p className='text-gray-700 leading-relaxed'>
								Каждая пара UGG изготавливается из премиальной овчины класса А,
								которая обеспечивает естественную терморегуляцию и невероятную
								мягкость.
							</p>
						</div>
						<div className='bg-stone-50 p-6 rounded-lg'>
							<h3 className='text-xl font-bold mb-4 uppercase tracking-wide'>
								ПРЕМИУМ ЗАМША
							</h3>
							<p className='text-gray-700 leading-relaxed'>
								Для внешней отделки используется высококачественная замша,
								обработанная специальными составами для защиты от влаги и
								загрязнений.
							</p>
						</div>
						<div className='bg-stone-50 p-6 rounded-lg'>
							<h3 className='text-xl font-bold mb-4 uppercase tracking-wide'>
								КОМФОРТ
							</h3>
							<p className='text-gray-700 leading-relaxed'>
								Анатомическая стелька и легкая подошва обеспечивают максимальный
								комфорт при ходьбе. UGG - это обувь, в которой вы забываете о
								своих ногах.
							</p>
						</div>
					</div>
				</div>

				<div className='text-center'>
					<h2 className='text-2xl font-bold mb-8 uppercase tracking-wide'>
						ОТКРОЙТЕ ДЛЯ СЕБЯ КОЛЛЕКЦИИ UGG
					</h2>
					<div className='flex flex-wrap justify-center gap-4'>
						<Link
							href='/women'
							className='px-8 py-3 bg-black text-white text-xs font-normal uppercase tracking-widest hover:bg-gray-800 transition-colors duration-200'
						>
							ЖЕНСКАЯ КОЛЛЕКЦИЯ
						</Link>
						<Link
							href='/men'
							className='px-8 py-3 bg-black text-white text-xs font-normal uppercase tracking-widest hover:bg-gray-800 transition-colors duration-200'
						>
							МУЖСКАЯ КОЛЛЕКЦИЯ
						</Link>
						<Link
							href='/collections'
							className='px-8 py-3 bg-transparent text-black border-2 border-black text-xs font-normal uppercase tracking-widest hover:bg-black hover:text-white transition-colors duration-200'
						>
							ВСЕ КОЛЛЕКЦИИ
						</Link>
					</div>
				</div>
			</div>
		</Layout>
	)
}
