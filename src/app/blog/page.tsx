import { Metadata } from 'next'
import Link from 'next/link'
import Layout from '../components/Layout'
import { blogPosts } from '../data/blogPosts'

export const metadata: Metadata = {
	title: 'Блог Golden Goose | Гиды, обзоры и советы по выбору кроссовок',
	description:
		'Читайте статьи о кроссовках Golden Goose: как отличить оригинал, где купить, обзоры моделей, советы по уходу и стилю.',
	keywords:
		'golden goose блог, голден гус статьи, как отличить оригинал, где купить golden goose, обзор моделей, уход за обувью',
	openGraph: {
		title: 'Блог Golden Goose Russia',
		description:
			'Гиды по покупке, обзоры моделей и советы по уходу за кроссовками Golden Goose',
		type: 'website',
	},
}

export default function BlogPage() {
	return (
		<Layout>
			<div className='min-h-screen bg-white'>
				<section className='py-12 bg-white border-b border-gray-100'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
						<div className='text-center'>
							<h1 className='text-2xl md:text-3xl font-light mb-3 text-black uppercase tracking-wide'>
								Блог Golden Goose
							</h1>
							<p className='text-xs text-gray-600 max-w-2xl mx-auto uppercase tracking-wider'>
								Гиды по покупке, обзоры моделей и советы экспертов
							</p>
						</div>
					</div>
				</section>

				<section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
						{blogPosts.map(post => (
							<article key={post.slug} className='group'>
								<Link href={`/blog/${post.slug}`} className='block'>
									<div className='relative aspect-square bg-stone-50 mb-4 overflow-hidden'>
										<img
											src={post.image}
											alt={post.title}
											className='w-full h-full object-cover group-hover:opacity-90 transition-opacity duration-200'
										/>
									</div>
									<div>
										<div className='flex items-center gap-3 mb-3'>
											<span className='text-xs uppercase tracking-wider text-gray-500'>
												{post.category}
											</span>
											<span className='text-xs text-gray-400'>•</span>
											<span className='text-xs text-gray-500'>
												{post.readTime}
											</span>
										</div>
										<h2 className='text-base font-normal uppercase tracking-wide mb-3 group-hover:opacity-60 transition-opacity line-clamp-2'>
											{post.title}
										</h2>
										<p className='text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed'>
											{post.excerpt}
										</p>
										<div className='flex flex-wrap gap-2 mb-4'>
											{post.tags.slice(0, 3).map(tag => (
												<span
													key={tag}
													className='text-xs text-gray-500 uppercase tracking-wider'
												>
													#{tag}
												</span>
											))}
										</div>
										<div className='pt-4 border-t border-gray-100'>
											<span className='text-xs text-gray-400 uppercase tracking-wider'>
												{new Date(post.date).toLocaleDateString('ru-RU', {
													year: 'numeric',
													month: 'long',
													day: 'numeric',
												})}
											</span>
										</div>
									</div>
								</Link>
							</article>
						))}
					</div>
				</section>

				<section className='bg-black text-white py-16'>
					<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
						<h2 className='text-xl md:text-2xl font-light mb-4 uppercase tracking-wide'>
							Готовы найти свою идеальную пару?
						</h2>
						<p className='text-xs text-gray-400 mb-8 uppercase tracking-wider'>
							Изучите нашу коллекцию премиальных кроссовок Golden Goose
						</p>
						<div className='flex flex-wrap gap-4 justify-center'>
							<Link
								href='/women'
								className='px-8 py-3 bg-white text-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-colors'
							>
								Женская коллекция
							</Link>
							<Link
								href='/men'
								className='px-8 py-3 border border-white text-white text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-colors'
							>
								Мужская коллекция
							</Link>
						</div>
					</div>
				</section>

				<script
					type='application/ld+json'
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'Blog',
							name: 'Golden Goose Russia Blog',
							description:
								'Статьи о кроссовках Golden Goose: гиды по покупке, обзоры моделей, советы по уходу',
							url: 'https://ggoose.vercel.app/blog',
							blogPost: blogPosts.map(post => ({
								'@type': 'BlogPosting',
								headline: post.title,
								description: post.excerpt,
								image: post.image,
								datePublished: post.date,
								author: { '@type': 'Organization', name: post.author },
								publisher: {
									'@type': 'Organization',
									name: 'Golden Goose Russia',
								},
							})),
						}),
					}}
				/>
			</div>
		</Layout>
	)
}
