'use client'

import Script from 'next/script'

const Analytics = () => {
	return (
		<>
			{/* Google Analytics */}
			<Script
				src='https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID'
				strategy='afterInteractive'
			/>
			<Script id='google-analytics' strategy='afterInteractive'>
				{`
					window.dataLayer = window.dataLayer || [];
					function gtag(){dataLayer.push(arguments);}
					gtag('js', new Date());
					gtag('config', 'GA_MEASUREMENT_ID');
				`}
			</Script>

			{/* Yandex Metrica */}
			<Script id='yandex-metrica' strategy='afterInteractive'>
				{`
					(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
					m[i].l=1*new Date();
					for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
					k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
					(window, document, "script", "https://mc.yandex.ru/metrika/tag.js?id=105881402", "ym");
					
					ym(105881402, "init", {
						ssr:true,
						webvisor:true,
						clickmap:true,
						ecommerce:"dataLayer",
						accurateTrackBounce:true,
						trackLinks:true
					});
				`}
			</Script>
			<noscript>
				<div>
					<img
						src='https://mc.yandex.ru/watch/105881402'
						style={{ position: 'absolute', left: '-9999px' }}
						alt=''
					/>
				</div>
			</noscript>

			{/* Google Search Console */}
			<meta name='google-site-verification' content='7af803aefbc7148b' />

			{/* Yandex Webmaster */}
			<meta name='yandex-verification' content='8b463955246dc5f2' />
		</>
	)
}

export default Analytics
