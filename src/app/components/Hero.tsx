'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'
import CollectionsModal from './CollectionsModal'

declare module 'react-slick' {
	interface SlickMethods {
		slickPrev(): void
		slickNext(): void
		slickGoTo(index: number): void
	}
}

const Hero = () => {
	const [currentSlide, setCurrentSlide] = useState(0)
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [modalCategory, setModalCategory] = useState<'women' | 'men'>('women')
	const sliderRef = useRef<
		Slider & {
			slickPrev: () => void
			slickNext: () => void
			slickGoTo: (index: number) => void
		}
	>(null)

	const handleOpenModal = (category: 'women' | 'men') => {
		setModalCategory(category)
		setIsModalOpen(true)
	}

	const slides = [
		{
			image:
				'https://res.cloudinary.com/dfnjuixu5/image/upload/v1748110823/hero_converted_zygjbi.webp',
			title: 'ДЛЯ НЕЕ',
			subtitle: 'Австралийский комфорт и стиль в женской коллекции UGG',
			cta: 'СМОТРЕТЬ КОЛЛЕКЦИЮ',
			link: '/women',
		},
		{
			image:
				'https://res.cloudinary.com/dfnjuixu5/image/upload/v1748110823/hero1_converted_lqebeg.webp',
			title: 'ДЛЯ НЕГО',
			subtitle: 'Премиальная мужская обувь UGG из натуральных материалов',
			cta: 'МУЖСКАЯ КОЛЛЕКЦИЯ',
			link: '/men',
		},
	]

	const settings = {
		dots: false,
		infinite: true,
		speed: 1000,
		slidesToShow: 1,
		slidesToScroll: 1,
		fade: true,
		autoplay: true,
		autoplaySpeed: 5000,
		pauseOnHover: false,
		arrows: false,
		beforeChange: (_oldIndex: number, newIndex: number) =>
			setCurrentSlide(newIndex),
	}

	return (
		<div className='relative h-[100vh] overflow-hidden'>
			<div className='absolute inset-0 w-full h-full'>
				<Slider ref={sliderRef} {...settings}>
					{slides.map((slide, index) => (
						<div key={index} className='relative h-[100vh]'>
							<div className='absolute inset-0 bg-black/50 sm:bg-black/40'></div>
							<img
								src={slide.image}
								alt={`UGG - ${slide.title}`}
								className='absolute inset-0 w-full h-full object-cover object-left sm:object-center'
							/>
						</div>
					))}
				</Slider>
			</div>

			<div className='absolute inset-0 z-10'>
				<div className='container mx-auto h-full flex flex-col md:flex-row'>
					<div className='hidden md:flex flex-col justify-center items-start w-[15%] border-r border-white/20 pr-8'>
						<div className='bg-black/30 backdrop-blur-sm p-6 rounded-lg'>
							<div className='flex flex-col space-y-4'>
								{slides.map((_, index) => (
									<button
										key={index}
										onClick={() => {
											if (sliderRef.current) {
												sliderRef.current.slickGoTo(index)
											}
										}}
										className='group flex items-center'
									>
										<div
											className={`h-[2px] ${
												currentSlide === index
													? 'w-8 bg-white'
													: 'w-4 bg-white/40 group-hover:bg-white/70'
											} transition-all duration-300 mr-3`}
										></div>
										<span
											className={`text-sm ${
												currentSlide === index
													? 'text-white'
													: 'text-white/40 group-hover:text-white/70'
											} transition-all duration-300`}
										>{`0${index + 1}`}</span>
									</button>
								))}
							</div>
							<div className='flex flex-col space-y-4 mt-8'>
								<button
									onClick={() => {
										if (sliderRef.current) {
											sliderRef.current.slickPrev()
										}
									}}
									className='group flex items-center'
								>
									<svg
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='currentColor'
										className='w-5 h-5 text-white/60 group-hover:text-white transition-colors duration-300 mr-2'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M15.75 19.5L8.25 12l7.5-7.5'
										/>
									</svg>
									<span className='text-white/60 group-hover:text-white transition-colors duration-300 text-xs uppercase tracking-wider'>
										Пред
									</span>
								</button>
								<button
									onClick={() => {
										if (sliderRef.current) {
											sliderRef.current.slickNext()
										}
									}}
									className='group flex items-center'
								>
									<svg
										xmlns='http://www.w3.org/2000/svg'
										fill='none'
										viewBox='0 0 24 24'
										strokeWidth={1.5}
										stroke='currentColor'
										className='w-5 h-5 text-white/60 group-hover:text-white transition-colors duration-300 mr-2'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											d='M8.25 4.5l7.5 7.5-7.5 7.5'
										/>
									</svg>
									<span className='text-white/60 group-hover:text-white transition-colors duration-300 text-xs uppercase tracking-wider'>
										След
									</span>
								</button>
							</div>
						</div>
					</div>

					<div className='flex items-center justify-center md:justify-start pl-4 sm:pl-6 md:pl-16 w-full md:w-[85%] h-full'>
						<motion.div
							key={`content-${currentSlide}`}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -20 }}
							transition={{ duration: 0.5 }}
							className='max-w-xs sm:max-w-sm md:max-w-md'
						>
							<div className='bg-black/40 backdrop-blur-sm p-6 md:p-8 rounded-lg'>
								<h1 className='text-3xl sm:text-4xl md:text-5xl font-light text-white tracking-wide mb-4 text-center md:text-left'>
									{slides[currentSlide].title}
								</h1>
								<p className='text-sm sm:text-base md:text-lg text-white mb-6 md:mb-8 font-light text-center md:text-left'>
									{slides[currentSlide].subtitle}
								</p>
								<div className='flex flex-col sm:flex-row gap-3 justify-center md:justify-start'>
									<button
										onClick={() =>
											handleOpenModal(currentSlide === 0 ? 'women' : 'men')
										}
										className='inline-block py-3 px-8 bg-white text-black text-xs tracking-widest hover:bg-gray-100 transition-all duration-300'
									>
										{slides[currentSlide].cta}
									</button>
									<Link
										href={slides[currentSlide].link}
										className='inline-block py-3 px-8 border border-white text-white text-xs tracking-widest hover:bg-white hover:text-black transition-all duration-300'
									>
										ВСЕ ТОВАРЫ
									</Link>
								</div>
							</div>
						</motion.div>
					</div>

					<div className='absolute bottom-8 left-0 right-0 z-20 flex justify-center md:hidden'>
						<div className='flex space-x-8 items-center'>
							<button
								onClick={() => {
									if (sliderRef.current) {
										sliderRef.current.slickPrev()
									}
								}}
								className='w-8 h-8 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full'
								aria-label='Предыдущий слайд'
							>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={2}
									stroke='currentColor'
									className='w-4 h-4 text-white'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M15.75 19.5L8.25 12l7.5-7.5'
									/>
								</svg>
							</button>
							<div className='flex space-x-4'>
								{slides.map((_, index) => (
									<button
										key={index}
										onClick={() => {
											if (sliderRef.current) {
												sliderRef.current.slickGoTo(index)
											}
										}}
										className={`w-3 h-3 rounded-full ${
											currentSlide === index ? 'bg-white' : 'bg-white/40'
										} transition-all`}
										aria-label={`Перейти к слайду ${index + 1}`}
									/>
								))}
							</div>
							<button
								onClick={() => {
									if (sliderRef.current) {
										sliderRef.current.slickNext()
									}
								}}
								className='w-8 h-8 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full'
								aria-label='Следующий слайд'
							>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									fill='none'
									viewBox='0 0 24 24'
									strokeWidth={2}
									stroke='currentColor'
									className='w-4 h-4 text-white'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										d='M8.25 4.5l7.5 7.5-7.5 7.5'
									/>
								</svg>
							</button>
						</div>
					</div>
				</div>
			</div>

			<CollectionsModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				category={modalCategory}
			/>
		</div>
	)
}

export default Hero
