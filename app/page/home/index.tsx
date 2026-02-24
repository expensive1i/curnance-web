import React from 'react';

import { CountryCard } from '@/app/components/country-card';
import { FeatureCard } from '@/app/components/feature-card';
import Footer from '@/app/components/footer';
import { ServiceCard } from '@/app/components/service-card';
import { TestimonialCard } from '@/app/components/testimonial-card';
import { services, testimonials, countries, features, steps } from '@/app/data';
import AppDownload from '@/app/components/app-download';
import WhyChooseUs from '@/app/components/why-choose-us';
import TransferUI from '@/app/components/home/transfer-ui';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	// --- Core SEO Metadata ---
	title: 'Curnance: Revolutionizing Multi-Currency Payments', // Refined homepage title
	description:
		'Curnance simplifies global finances for individuals and businesses. Manage multiple currencies, make secure payments, and unlock borderless opportunities on one platform.', // Expanded homepage description

	// --- Keywords ---
	keywords: [
		'Curnance',
		'multi-currency account',
		'borderless finance',
		'international payments',
		'fintech Africa',
		'global payments',
		'online payments',
		'business finance',
		'personal finance',
		'currency exchange',
		'secure payments',
		'remittance',
		'virtual debit card'
	],

	// --- URL & Indexing Control ---
	alternates: {
		canonical: 'https://curnance.com/' // Canonical URL for the homepage
	},
	robots: {
		// Standard robot directives for homepage
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-image-preview': 'large',
			'max-snippet': -1, // Allow Google to decide snippet length
			'max-video-preview': -1 // Allow video previews
		}
	},

	// --- Open Graph Metadata (for Facebook, LinkedIn, etc.) ---
	openGraph: {
		title: 'Curnance: Revolutionizing Multi-Currency Payments', // Consistent title for social sharing
		description:
			'Simplifying global finances for individuals and businesses. One platform, endless possibilities.', // Concise description for social context (closer to original input)
		url: 'https://curnance.com/', // The homepage URL for sharing
		siteName: 'Curnance', // Essential for branding on social shares
		images: [
			{
				url: 'https://curnance.com/icon.png', // Using the consistent brand icon URL
				width: 1200, // Standard OG width
				height: 630, // Standard OG height
				alt: 'Curnance - Borderless Financial Platform Logo' // Descriptive alt text for the homepage
			}
		],
		locale: 'en_US', // Specify content language/region
		type: 'website' // Crucial: Indicates this is the main site/entry point
	},

	// --- Twitter Card Metadata (for Twitter sharing) ---
	twitter: {
		card: 'summary_large_image', // Card type
		title: 'Curnance: Revolutionizing Multi-Currency Payments', // Twitter title
		description:
			'Simplifying global finances for individuals and businesses. One platform, endless possibilities.', // Twitter description
		images: ['https://curnance.com/icon.png'] // Twitter image (same as OG)
		// Optional: Add your site's Twitter handle (e.g., @Curnance)
		// site: '@YourTwitterHandle',
		// Optional: Add the content creator's Twitter handle if relevant
		// creator: '@CreatorTwitterHandle',
	}

	// --- Optional: Application & Appearance ---
	// themeColor: '#1A73E8', // Example: Use Curnance brand color
	// manifest: '/manifest.json', // Link to PWA manifest if applicable

	// --- Optional: Verification (Often placed in the root layout `app/layout.tsx`) ---
	// verification: {
	//   google: 'YOUR_GOOGLE_SITE_VERIFICATION_CODE',
	//   // other verification tags...
	// },
};

export const Hero: React.FC = () => {
	return (
		<>
			<header
				className="relative w-full overflow-hidden min-h-0 flex flex-col justify-center items-center bg-fixed bg-cover bg-center"
				style={{ backgroundImage: "url('https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9')" }}
			>
				{/* Semi-transparent overlay */}
				<div className="absolute inset-0 bg-blue-900/30 pointer-events-none"></div>
				{/* Animated Shapes */}
				<div className="hidden lg:block">
					<div className="absolute top-20 left-20 w-64 h-64 border border-white/10 rounded-full animate-spin" style={{ animationDuration: '30s' }}></div>
					<div className="absolute bottom-40 right-20 w-40 h-40 border border-white/10 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
					<div className="absolute top-40 right-1/4 w-20 h-20 border border-white/10 rounded-full animate-spin" style={{ animationDuration: '15s' }}></div>
				</div>
				{/* Main Content Container */}
				<div className="relative container mx-auto px-4 pt-45 z-10 pb-40">
					<div className="flex flex-col items-center text-center mb-20 sm:mb-28 md:mb-32 px-2 sm:px-0">
						<h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
							<span className="block sm:inline">Revolutionizing Multi-Currency</span>
							<br className="hidden sm:block" />
							<span className="block sm:inline bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
								Payments with <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">Curnance</span>
							</span>
						</h1>
						<p className="text-sm sm:text-base md:text-lg max-w-2xl text-blue-100 mb-6 sm:mb-10">
							Simplifying finances for individuals and businesses. One platform, endless possibilities.
						</p>
					</div>
					{/* Improved Phone Mockups Section - More Responsive */}
					<div className="absolute left-0 right-0 bottom-0 w-full flex items-end justify-center gap-2 sm:gap-6 z-20">
						{/* Left Phone */}
						<div>
							<img
								src="/images/mockup-2.png"
								alt="Phone Mockup 1"
								className="h-[120px] sm:h-[160px] md:h-[200px] lg:h-[240px] w-auto object-contain"
							/>
						</div>
						{/* Center Phone */}
						<div className="relative">
							<img
								src="/images/mockup.png"
								alt="Phone Mockup 2"
								className="h-[120px] sm:h-[160px] md:h-[200px] lg:h-[240px] w-auto object-contain"
							/>
							<div className="absolute -top-2  sm:-top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-blue-600 rounded-full text-xs text-white font-medium">
								CURNANCE
							</div>
						</div>
						{/* Right Phone */}
						<div>
							<img
								src="/images/mockup-1.png"
								alt="Phone Mockup 3"
								className="h-[120px] sm:h-[160px] md:h-[200px] lg:h-[240px] w-auto object-contain"
							/>
						</div>
					</div>
					{/* Gradient overlay at the bottom of the hero section */}
					<div className="absolute left-0 right-0 bottom-0 h-16 md:h-24 bg-gradient-to-t from-blue-900/80 to-transparent z-30 pointer-events-none"></div>
				</div>
			</header>

			{/* Stats Section - Moved outside hero */}
			<section className="bg-white py-16 px-6 md:py-20 md:px-20">
				<div className="max-w-6xl mx-auto">
					<div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
						<div className="text-center">
							<p className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900">5+</p>
							<p className="text-base md:text-lg text-gray-600 mt-2">Currencies</p>
						</div>
						<div className="text-center">
							<p className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900">99.9%</p>
							<p className="text-base md:text-lg text-gray-600 mt-2">Uptime</p>
						</div>
						<div className="text-center">
							<p className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900">0%</p>
							<p className="text-base md:text-lg text-gray-600 mt-2">Lower Fees</p>
						</div>
						<div className="text-center">
							<p className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900">24/7</p>
							<p className="text-base md:text-lg text-gray-600 mt-2">Support</p>
						</div>
					</div>
				</div>
			</section>

			<main className="flex overflow-hidden flex-col items-center bg-white">
				<TransferUI />

				<h1 className="mt-24 text-lg font-light sm:text-2xl sm:font-medium leading-loose text-center text-stone-900 max-md:mt-10 max-md:max-w-full max-md:px-2">
					We offer a wide range of financial services tailored to your needs
				</h1>

				<section className="mt-8 max-md:mt-3 w-full max-w-[1179px] max-md:max-w-full max-md:px-4">
					<div className="flex gap-5 max-md:flex-col">
						{services.slice(0, 2).map((service, index) => (
							<ServiceCard key={index} {...service} />
						))}
					</div>
				</section>

				<section className="mt-8 w-full max-w-[1179px] max-md:max-w-full max-md:px-4">
					<div className="flex gap-5 max-md:flex-col">
						{services.slice(2).map((service, index) => (
							<ServiceCard key={index} {...service} />
						))}
					</div>
				</section>

				<section className="flex overflow-hidden flex-col items-center self-stretch px-20 pt-20 mt-24 w-full bg-blue-900 max-md:px-5 max-md:mt-10 max-md:max-w-full">
					<div className="flex flex-col items-center w-full max-w-[1189px] max-md:max-w-full">
						<h2 className="text-3xl max-md:text-lg font-medium leading-none text-white max-md:max-w-full">
							Best features provided by Curnance
						</h2>
						<p className="mt-5 max-md:text-sm leading-8 text-center text-white w-[752px] max-md:max-w-full">
							With Curnance, you can now facilitate payments, get funds in any country, making it
							easy to use a virtual card to make payments.
						</p>
						<div className="flex flex-wrap gap-2 items-start self-stretch mt-12 max-md:mt-10">
							{features.map((feature, index) => (
								<FeatureCard key={index} {...feature} />
							))}
						</div>
					</div>
				</section>
				<WhyChooseUs />

				<section className="flex relative flex-col justify-center items-center self-stretch px-20 py-24 mt-24 w-full min-h-[442px] max-md:px-5 max-md:pb-24 max-md:mt-10 max-md:max-w-full">
					<img
						loading="lazy"
						src="https://cdn.builder.io/api/v1/image/assets/TEMP/483f1797217303b48408031668a4eda84424bd55984d1ec9dc82eabccdc01da3?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9"
						alt=""
						className="object-cover absolute inset-0 size-full"
					/>
					<div className="flex relative flex-col mb-0 w-full max-w-[1184px] max-md:mb-2.5 max-md:max-w-full">
						<h2 className="self-center text-2xl font-medium leading-none text-center text-white max-md:max-w-full">
							With Curnance, you can now facilitate payments, get funds in any of these countries:
						</h2>
						<div className="flex mt-16 gap-6 overflow-x-auto text-lg tracking-normal leading-loose text-black max-md:mt-10 max-md:max-w-full scrollbar-hide">
							<div className="flex flex-nowrap gap-6 px-5 max-md:gap-4">
								{countries.map((country, index) => (
									<CountryCard key={index} {...country} />
								))}
							</div>
						</div>
					</div>
				</section>

				<section className="bg-white py-12 px-6 md:py-16 md:px-20">
					<div className="max-w-6xl mx-auto">
						{/* Header Section */}
						<div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
							{/* Left Content */}
							<div>
								<h1 className="text-4xl font-medium text-gray-900">
									Join the <br /> Financial Revolution
								</h1>
								<p className="mt-4 text-md text-gray-700 leading-relaxed">
									At Curnance, we're transforming global finance. Break free from traditional
									banking and step into a borderless future. Whether it's sending money, making
									payments, or managing finances across borders, we make it simple, transparent, and
									efficient.
								</p>
							</div>

							{/* Right Content - Image */}
							<div className="flex justify-center">
								<img
									src="/images/lady.png"
									alt="Person holding a phone"
									className="w-full max-w-md rounded-lg shadow-md"
								/>
							</div>
						</div>

						{/* Video Section */}
						<div className="mt-16">
							<h2 className="text-center text-xl font-medium text-gray-900">
								Curious about Curnance? Watch the video to learn more about it
							</h2>
							<div className="flex justify-center mt-8">
								<iframe
									width="100%"
									height="315"
									src="https://www.youtube.com/embed/9Y6sYXPUQ5g"
									title="Curnance - Experience the future of finance"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
									allowFullScreen
									className="w-full max-w-2xl aspect-video rounded-lg shadow-md"
								></iframe>
							</div>
						</div>
					</div>
				</section>

				<section className="bg-gray-50 w-[100%] py-12 px-6 md:py-16 md:px-20">
					<div className="max-w-6xl mx-auto">
						{/* Header Section */}
						<div className="">
							<h2 className="text-2xl font-semibold text-gray-900">How it works</h2>
							<p className="mt-2 text-md text-gray-600">Follow these instructions to get started</p>
						</div>

						{/* Steps Section */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative sm:bottom-[68px]">
							<div></div> {/* Empty column for alignment */}
							<div className="space-y-8">
								{steps.map((step, index) => (
									<div key={index} className="flex items-start gap-4">
										{/* Step Number */}
										<div className="flex p-3 items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-semibold text-lg">
											{step.number}
										</div>

										{/* Step Content */}
										<div>
											<h3 className="text-lg font-medium text-[#002495]">{step.title}</h3>
											<p className="mt-1 text-sm text-gray-600">{step.description}</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</section>
				<section className="mt-10 w-full max-w-[1182px] max-md:mt-10 max-md:px-7 max-md:max-w-full mb-20">
					<div className="flex flex-col self-start max-md:max-w-full">
						<h2 className="text-2xl font-medium leading-none text-blue-700 max-md:max-w-full">
							Testimonial
						</h2>
						<p className="self-start mt-3.5 text-md max-md:text-sm leading-loose text-center text-slate-600 max-md:max-w-full">
							Genuine Testimonials from Satisfied Customers
						</p>
					</div>
					<div className="mt-8 max-md:max-w-full">
						<div className="flex gap-5 max-md:flex-col">
							{testimonials.map((testimonial, index) => (
								<TestimonialCard key={index} {...testimonial} />
							))}
						</div>
					</div>
				</section>
			</main>
			<AppDownload />
			<Footer />
		</>
	);
};
