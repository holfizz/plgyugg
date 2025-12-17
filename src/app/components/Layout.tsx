'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ReactNode } from 'react'
import { useStore } from '../store/useStore'
import Footer from './Footer'
import Header from './Header'

interface LayoutProps {
	children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
	const { notifications, removeNotification } = useStore()

	return (
		<div className='flex flex-col min-h-screen'>
			<Header />
			<main className='flex-grow'>{children}</main>
			<Footer />

			{/* Уведомления - приглушенный дизайн */}
			<div className='fixed bottom-6 right-6 z-50 space-y-3'>
				<AnimatePresence>
					{notifications.map(notification => (
						<motion.div
							key={notification.id}
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{
								opacity: 0,
								x: 50,
								transition: { duration: 0.2 },
							}}
							className={`p-4 rounded-xl shadow-lg max-w-sm ${
								notification.type === 'success'
									? 'bg-green-50 border border-green-200'
									: notification.type === 'error'
									? 'bg-red-50 border border-red-200'
									: 'bg-blue-50 border border-blue-200'
							}`}
						>
							<div className='flex items-start gap-3'>
								<div
									className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
										notification.type === 'success'
											? 'bg-green-500'
											: notification.type === 'error'
											? 'bg-red-500'
											: 'bg-blue-500'
									}`}
								>
									{notification.type === 'success' ? (
										<svg
											className='w-3 h-3 text-white'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M5 13l4 4L19 7'
											/>
										</svg>
									) : notification.type === 'error' ? (
										<svg
											className='w-4 h-4 text-white'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M6 18L18 6M6 6l12 12'
											/>
										</svg>
									) : (
										<svg
											className='w-4 h-4 text-white'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth={2}
												d='M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
											/>
										</svg>
									)}
								</div>
								<p
									className={`flex-1 text-sm font-medium ${
										notification.type === 'success'
											? 'text-green-800'
											: notification.type === 'error'
											? 'text-red-800'
											: 'text-blue-800'
									}`}
								>
									{notification.message}
								</p>
								<button
									onClick={() => removeNotification(notification.id)}
									className='flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors'
								>
									<svg
										className='w-5 h-5'
										fill='none'
										stroke='currentColor'
										viewBox='0 0 24 24'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M6 18L18 6M6 6l12 12'
										/>
									</svg>
								</button>
							</div>
						</motion.div>
					))}
				</AnimatePresence>
			</div>
		</div>
	)
}
