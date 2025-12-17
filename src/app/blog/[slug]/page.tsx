import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import Header from '../../components/Header'
import { blogPosts } from '../../data/blogPosts'

interface BlogPostPageProps {
	params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
	return blogPosts.map(post => ({ slug: post.slug }))
}

export async function generateMetadata({
	params,
}: BlogPostPageProps): Promise<Metadata> {
	const { slug } = await params
	const post = blogPosts.find(p => p.slug === slug)
	if (!post) return { title: 'Статья не найдена' }
	return {
		title: `${post.title} | Golden Goose Blog`,
		description: post.excerpt,
		keywords: post.tags.join(', '),
		openGraph: {
			title: post.title,
			description: post.excerpt,
			type: 'article',
			publishedTime: post.date,
			images: [post.image],
		},
	}
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
	const { slug } = await params
	const post = blogPosts.find(p => p.slug === slug)
	if (!post) notFound()

	const relatedPosts = blogPosts
		.filter(p => p.category === post.category && p.slug !== post.slug)
		.slice(0, 3)

	return (
		<div className='min-h-screen bg-white'>
			<Header />
			<div className='container mx-auto px-4 py-4'>
				<nav className='text-sm text-gray-600'>
					<Link href='/' className='hover:text-black'>
						Главная
					</Link>
					<span className='mx-2'>/</span>
					<Link href='/blog' className='hover:text-black'>
						Блог
					</Link>
					<span className='mx-2'>/</span>
					<span className='text-black'>{post.title}</span>
				</nav>
			</div>

			<div className='relative h-[400px] md:h-[500px] w-full mb-8'>
				<img
					src={post.image}
					alt={post.title}
					className='w-full h-full object-cover'
				/>
				<div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent' />
			</div>

			<article className='container mx-auto px-4 max-w-4xl'>
				<header className='mb-8'>
					<div className='flex items-center gap-4 text-sm text-gray-600 mb-4'>
						<span className='bg-black text-white px-4 py-1 rounded-full'>
							{post.category}
						</span>
						<span>{post.date}</span>
						<span>•</span>
						<span>{post.readTime}</span>
					</div>
					<h1 className='text-4xl md:text-5xl font-bold mb-4'>{post.title}</h1>
					<p className='text-xl text-gray-600 mb-6'>{post.excerpt}</p>
					<div className='flex items-center gap-3 pb-6 border-b'>
						<span className='text-sm text-gray-600'>Автор:</span>
						<span className='font-semibold'>{post.author}</span>
					</div>
				</header>

				<div className='prose prose-lg max-w-none mb-12 prose-headings:font-bold prose-h1:text-4xl prose-h1:mt-12 prose-h1:mb-6 prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-h4:text-xl prose-h4:mt-6 prose-h4:mb-3 prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6 prose-ul:my-6 prose-ul:list-disc prose-ul:pl-6 prose-ol:my-6 prose-ol:list-decimal prose-ol:pl-6 prose-li:text-gray-700 prose-li:mb-2 prose-strong:text-black prose-strong:font-bold prose-a:text-black prose-a:underline hover:prose-a:text-gray-600 prose-blockquote:border-l-4 prose-blockquote:border-black prose-blockquote:pl-4 prose-blockquote:italic prose-table:w-full prose-table:border-collapse prose-th:border prose-th:border-gray-300 prose-th:bg-gray-50 prose-th:p-3 prose-th:text-left prose-td:border prose-td:border-gray-300 prose-td:p-3 prose-hr:border-gray-300 prose-hr:my-8'>
					<ReactMarkdown>{post.content}</ReactMarkdown>
				</div>

				<div className='flex flex-wrap gap-2 mb-12 pb-12 border-b'>
					<span className='text-gray-600 mr-2'>Теги:</span>
					{post.tags.map(tag => (
						<span
							key={tag}
							className='bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors'
						>
							#{tag}
						</span>
					))}
				</div>

				<div className='bg-gray-50 rounded-lg p-8 mb-12 text-center'>
					<h3 className='text-2xl font-bold mb-4'>
						Понравилась статья? Поделитесь!
					</h3>
					<p className='text-gray-600 mb-6'>
						Помогите друзьям узнать больше о Golden Goose
					</p>
					<div className='flex gap-4 justify-center'>
						<Link
							href='/women'
							className='bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors'
						>
							Смотреть коллекцию
						</Link>
						<Link
							href='/contacts'
							className='bg-white text-black border-2 border-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors'
						>
							Связаться с нами
						</Link>
					</div>
				</div>
			</article>

			{relatedPosts.length > 0 && (
				<section className='bg-gray-50 py-16'>
					<div className='container mx-auto px-4'>
						<h2 className='text-3xl font-bold mb-8 text-center'>
							Читайте также
						</h2>
						<div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto'>
							{relatedPosts.map(relatedPost => (
								<article
									key={relatedPost.slug}
									className='bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300'
								>
									<Link href={`/blog/${relatedPost.slug}`}>
										<div className='relative h-48 w-full'>
											<img
												src={relatedPost.image}
												alt={relatedPost.title}
												className='w-full h-full object-cover hover:scale-105 transition-transform duration-300'
											/>
										</div>
									</Link>
									<div className='p-6'>
										<span className='text-xs bg-gray-100 px-3 py-1 rounded-full'>
											{relatedPost.category}
										</span>
										<Link href={`/blog/${relatedPost.slug}`}>
											<h3 className='text-xl font-bold mt-3 mb-2 hover:text-gray-600 transition-colors'>
												{relatedPost.title}
											</h3>
										</Link>
										<p className='text-gray-600 text-sm mb-4 line-clamp-2'>
											{relatedPost.excerpt}
										</p>
										<Link
											href={`/blog/${relatedPost.slug}`}
											className='text-black font-semibold hover:underline text-sm'
										>
											Читать далее →
										</Link>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>
			)}

			<script
				type='application/ld+json'
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'BlogPosting',
						headline: post.title,
						description: post.excerpt,
						image: post.image,
						datePublished: post.date,
						author: { '@type': 'Organization', name: post.author },
						publisher: {
							'@type': 'Organization',
							name: 'Golden Goose Russia',
							logo: {
								'@type': 'ImageObject',
								url: 'https://goldengoose-russia.ru/logo.png',
							},
						},
						mainEntityOfPage: {
							'@type': 'WebPage',
							'@id': `https://goldengoose-russia.ru/blog/${post.slug}`,
						},
					}),
				}}
			/>
		</div>
	)
}
