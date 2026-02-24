import AppDownload from '@/app/components/app-download';
import Footer from '@/app/components/footer';
import Navbar from '@/app/components/navigation';
import { Feature } from '@/app/components/services/feature';
import { ServiceCard } from '@/app/components/services/services-card';

import type { Metadata } from 'next';
export const metadata: Metadata = {
	// --- Core SEO Metadata ---
	title: 'Empower Your Future with Curnance FundLife', // Using original title, added brand
	description:
		'Use Curnance FundLife to seamlessly pay school fees, medical bills, and access ATMs globally. Manage essential life expenses easily, wherever you are.', // Enhanced description

	// --- Keywords ---
	keywords: [
		'Curnance',
		'FundLife',
		'pay school fees',
		'pay medical bills',
		'ATM access',
		'global payments',
		'expense management',
		'student finance',
		'healthcare payments',
		'fintech Africa',
		'international student',
		'migrant finance',
		'life expenses',
		'global ATM',
		'education payment',
		'healthcare funding'
	],

	// --- URL & Indexing Control ---
	alternates: {
		canonical: 'https://www.curnance.com/fund-life' // Canonical URL for the FundLife page
	},
	robots: {
		// Standard robot directives
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-image-preview': 'large',
			'max-snippet': -1,
			'max-video-preview': -1
		}
	},

	// --- Open Graph Metadata (for Facebook, LinkedIn, etc.) ---
	openGraph: {
		title: 'Empower Your Future with Curnance FundLife', // Consistent title for social sharing
		description:
			'Seamlessly pay school fees, medical bills, and access ATMs globally with Curnance FundLife.', // Concise description for social context
		url: 'https://www.curnance.com/fund-life', // The URL for sharing
		siteName: 'Curnance', // Site name
		images: [
			{
				url: 'https://curnance.com/icon.png', // Using the consistent brand icon URL
				width: 1200, // Standard OG width
				height: 630, // Standard OG height
				alt: 'Curnance FundLife - Manage Life Expenses Globally' // Relevant alt text for the FundLife page
			}
		],
		locale: 'en_IE', // Locale set based on context (Dublin, Ireland)
		type: 'website' // Page describes a specific feature/service
	},

	// --- Twitter Card Metadata (for Twitter sharing) ---
	twitter: {
		card: 'summary_large_image', // Card type
		title: 'Empower Your Future with Curnance FundLife', // Twitter title
		description:
			'Seamlessly pay school fees, medical bills, and access ATMs globally with Curnance FundLife.', // Twitter description
		images: ['https://curnance.com/icon.png'] // Twitter image (same as OG)
		// Optional: Add your site's Twitter handle (e.g., @Curnance)
		// site: '@YourTwitterHandle',
		// Optional: Add the content creator's Twitter handle if relevant
		// creator: '@CreatorTwitterHandle',
	}

	// --- Optional: Application & Appearance ---
	// themeColor: '#1A73E8', // Example: Use Curnance brand color
	// manifest: '/manifest.json',

	// --- Optional: Verification (Usually better placed in the root layout `app/layout.tsx`) ---
	// verification: {
	//   google: 'YOUR_GOOGLE_SITE_VERIFICATION_CODE',
	//   // other verification tags...
	// },
};

const whyChooseCards = [
	{
		number: '1',
		title: 'Instant Access to Funds',
		description: 'Our debit card gives you quick access to your money, anytime, anywhere—no delays.'
	},
	{
		number: '2',
		title: 'Affordable fees',
		description: 'Enjoy transparent pricing with no hidden fees, letting you focus on what matters.'
	},
	{
		number: '3',
		title: 'Designed for you',
		description: 'PFundLife provides flexible solutions for students, professionals, and travelers.'
	}
];

const features = [
	{
		number: '1',
		title: 'Pay School Fees Worldwide',
		description:
			"Whether you're studying in South Africa or abroad, FundLife makes it easy to pay your tuition fees on time, in any currency, and from any location",
		image: '/images/fund-life.png',
		imageAlt: 'Pay Fees'
	},
	{
		number: '2',
		title: 'Cover Medical Bills with Ease',
		description:
			'Healthcare should be stress-free. FundLife ensures that you can settle your medical expenses without borders, giving you and your family peace of mind',
		image: '/images/fund-life1.png',
		imageAlt: 'Medical bills',
		isReversed: true
	},
	{
		number: '3',
		title: 'Access Global ATMs',
		description:
			"Access your funds from any ATM around the world with our reliable and secure network, ensuring you're never far from your finances",
		image: '/images/fund-life2.png',
		imageAlt: 'Peer to Peer Lending Feature'
	}
];

const FundLife = () => {
	return (
		<>
			<Navbar />
			<main className="flex overflow-hidden flex-col items-center bg-white">
				<header className="flex relative flex-col items-center w-full max-md:max-w-full">
					<img
						loading="lazy"
						src="https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9"
						alt="Hero background"
						className="object-cover absolute inset-0 size-full"
					/>

					{/* Hero Section */}
					<section className="flex max-md:px-4 relative sm:flex-row flex-col justify-between items-center m-12 w-full max-w-[1184px] max-md:mt-10 max-md:mb-2.5">
						<div className="flex flex-col max-md:max-w-full max-md:text-center w-[537px] ">
							<h1 className="text-[40px] max-md:text-2xl  max-md:leading font-semibold text-white leading-[60px] max-md:max-w-full">
								Empower Your Future With FundLife
							</h1>
							<p className="mt-[30px] text-lg font-medium max-md:text-sm leading-[30px] text-zinc-100 max-md:max-w-full">
								Seamlessly pay school fees, medical bills, and access ATMs globally—wherever life
								takes you
							</p>
							<button className="gap-2.5 max-md:self-center max-md:mb-8 self-stretch px-2.5 py-3.5 mt-10 max-w-full text-sm font-medium leading-loose text-center text-blue-700 bg-white rounded-md min-h-[50px] w-[180px]">
								Get Started
							</button>
						</div>
						<div className="">
							<img
								loading="lazy"
								src="/images/life-illustration.png"
								alt="Earth illustration"
								className="relative left-[225px] max-md:left-[44px]"
							/>
						</div>
					</section>
				</header>

				<section className="flex flex-col self-center mt-24 w-full min-h-[492px] max-md:mt-10 max-md:max-w-full">
					<div className="z-10 self-center mr-0 w-full max-w-[1181px] max-md:px-5">
						<span className="text-base px-6 py-1.5 leading-8 text-blue-900 rounded-lg bg-blue-100 bg-opacity-20">
							Our services
						</span>
					</div>

					{features.map((feature, index) => (
						<Feature key={index} {...feature} />
					))}
				</section>

				{/* Why Choose Us Section */}
				<section className="flex self-center mt-24 mb-24 w-full max-w-[1181px] max-md:mt-10 max-md:max-w-full max-md:px-4">
					<div className="flex flex-col grow shrink-0 basis-0 w-fit max-md:max-w-full">
						<h2 className="z-10 self-start px-6 py-1.5 mr-0 text-base leading-8 text-blue-900 rounded-lg bg-blue-100 bg-opacity-20 max-md:px-5">
							Why choose us
						</h2>
						<span className="mt-5 w-[764px] max-md:w-[314px] text-base text-slate-600">
							At FundLife, we’re committed to empowering your financial future. Here&apos;s why you
							should choose us
						</span>
						<div className="flex flex-wrap gap-6 items-start mt-8 w-full min-h-[295px] max-md:max-w-full">
							{whyChooseCards.map((card, index) => (
								<ServiceCard key={index} {...card} />
							))}
						</div>
					</div>
				</section>

				<header className="flex mb-24 max-w-[1181px] relative flex-col items-center w-full max-md:pb-24 max-md:max-w-full">
					<img
						loading="lazy"
						src="https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9"
						alt="Hero background"
						className="object-cover absolute inset-0 size-full rounded-2xl max-md:px-2"
					/>

					<section className="w-full relative  max-md:mt-10 max-md:max-w-full  px-8 py-16 flex justify-center items-center">
						<div className="text-center max-w-lg">
							<h2 className="text-[30px] font-semibold text-white">
								Ready to Take Control of Your Finances?
							</h2>
							<p className="mt-4 text-sm md:text-base text-zinc-100">
								Join thousands of users who trust FundLyf for their global financial needs.
							</p>
							<button className="mt-8 px-6 py-3 bg-white w-[180px] h-[50px] text-blue-600 font-medium rounded-lg hover:bg-blue-100 transition">
								Get Started
							</button>
						</div>
					</section>
				</header>

				<AppDownload />
			</main>
			<Footer />
		</>
	);
};

export default FundLife;
