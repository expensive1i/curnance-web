import Navbar from '@/app/components/navigation';
import Footer from '@/app/components/footer';
import { Feature } from '@/app/components/services/feature';
import { ServiceCard } from '@/app/components/services/services-card';
import AppDownload from '@/app/components/app-download';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	// --- Core SEO Metadata ---
	title: 'Curnance Money Transfer | Fast, Secure & Earn Interest', // Enhanced title with brand and key benefits
	description:
		'Send money fast and securely to any bank account with Curnance. Enjoy seamless transfers and earn interest on your account balance—all in one platform.', // Enhanced description

	// --- Keywords ---
	keywords: [
		'Curnance',
		'money transfer',
		'send money',
		'secure money transfer',
		'fast money transfer',
		'bank transfer',
		'earn interest',
		'remittance',
		'international money transfer',
		'fintech Africa',
		'online transfer',
		'low fee transfer',
		'transfer money Ireland', // Locale-specific keyword
		'send money from Ireland', // Locale-specific keyword
		'cross-border payments'
	],

	// --- URL & Indexing Control ---
	alternates: {
		canonical: 'https://www.curnance.com/money-transfer' // Canonical URL for this page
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
		title: 'Curnance Money Transfer | Fast, Secure & Earn Interest', // Consistent title for social sharing
		description:
			'Send money effortlessly and securely to any bank account with Curnance. Plus, earn interest on your balance.', // Concise description for social context (closer to original input)
		url: 'https://www.curnance.com/money-transfer', // The URL for sharing
		siteName: 'Curnance', // Site name
		images: [
			{
				url: 'https://curnance.com/icon.png', // Using the consistent brand icon URL
				width: 1200, // Standard OG width
				height: 630, // Standard OG height
				alt: 'Curnance Fast Money Transfer Service' // Relevant alt text for the money transfer page
			}
		],
		locale: 'en_IE', // Locale set based on context (Dublin, Ireland)
		type: 'website' // Page describes a specific service
	},

	// --- Twitter Card Metadata (for Twitter sharing) ---
	twitter: {
		card: 'summary_large_image', // Card type
		title: 'Curnance Money Transfer | Fast, Secure & Earn Interest', // Twitter title
		description:
			'Send money effortlessly and securely to any bank account with Curnance. Plus, earn interest on your balance.', // Twitter description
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
		title: 'Simple, Seamless Process',
		description:
			'Our platform makes money transfers easy with just a few clicks, anytime, anywhere.'
	},
	{
		number: '2',
		title: 'Global reach',
		description:
			'Our global network lets you send money to almost any country quickly and efficiently'
	},
	{
		number: '3',
		title: 'Secure & Reliable',
		description: 'We secure your funds with encrypted and monitored transactions.'
	}
];

const features = [
	{
		number: '1',
		title: 'Cross border payments',
		description:
			'Effortlessly send and receive money across borders. Our platform ensures fast and secure transactions, allowing you to connect with loved ones or conduct business anywhere in the world.',
		image: '/images/money-transfer1.png',
		imageAlt: 'Cross border payments'
	},
	{
		number: '2',
		title: 'Get quick loans from your friends',
		description:
			'Need Cash Fast? Get Quick Loans from Your Friends – Simple, Secure, and Instant. Borrow what you need with just a few taps',
		image: '/images/money-transfer2.png',
		imageAlt: 'Quick Loans Feature',
		isReversed: true
	},
	{
		number: '3',
		title: 'Access Peer to Peer Lending platform',
		description:
			'Connect directly with individual lenders through our Peer-to-Peer Lending platform, offering you personalized loan options and potentially lower rates',
		image: '/images/money-transfer3.png',
		imageAlt: 'Peer to Peer Lending Feature'
	}
];

const MoneyTransfer = () => {
	return (
		<>
			<Navbar />
			<main className="flex overflow-hidden flex-col items-center bg-white">
				<header className="flex relative flex-col items-center w-full max-md:pb-24 max-md:max-w-full">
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
								Fast, Seamless and efficient money transfer
							</h1>
							<p className="mt-[30px] text-lg font-medium max-md:text-sm leading-[30px] text-zinc-100 max-md:max-w-full">
								Send money to any bank account effortlessly and securely. Plus, earn interest on
								your balance—all in one place{' '}
							</p>
							<button className="gap-2.5 max-md:self-center max-md:mb-8 self-stretch px-2.5 py-3.5 mt-10 max-w-full text-sm font-medium leading-loose text-center text-blue-700 bg-white rounded-md min-h-[50px] w-[180px]">
								Get Started
							</button>
						</div>
						<div className="h-[510px] w-[501px] max-md:ml-[90px] max-md:h-[290px] max-md:w-[336px]">
							<img loading="lazy" src="/images/hand-illustration.png" alt="Earth illustration" />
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
							we understand that when it comes to sending money, speed, reliability, and convenience
							are essential. That’s why we offer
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
								Enjoy the freedom to shop, pay bills, and manage your money effortlessly with our
								secure virtual debit card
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

export default MoneyTransfer;
