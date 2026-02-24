import AppDownload from '@/app/components/app-download';
import Footer from '@/app/components/footer';
import Navbar from '@/app/components/navigation';
import { Feature } from '@/app/components/services/feature';
import { ServiceCard } from '@/app/components/services/services-card';
import { Metadata } from 'next';

export const metadata: Metadata = {
	// --- Core SEO Metadata ---
	title: 'Curnance Global Debit Card | Shop Online & Pay Securely', // Enhanced title
	description:
		'Get your Curnance virtual debit card for secure online shopping, bill payments, and easy money management across borders. Accessible anytime, anywhere.', // Enhanced description

	// --- Keywords ---
	keywords: [
		'Curnance',
		'debit card',
		'virtual debit card',
		'global debit card',
		'online shopping',
		'pay bills',
		'secure payments',
		'money management',
		'fintech Africa',
		'cross-border spending',
		'anytime anywhere card',
		'virtual card'
	],

	// --- URL & Indexing Control ---
	alternates: {
		canonical: 'https://www.curnance.com/debit-card' // Canonical URL for this specific page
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
		title: 'Curnance Global Debit Card | Shop Online & Pay Securely', // Consistent title for social sharing
		description:
			'Shop online, pay bills & manage money securely with the Curnance virtual debit card.', // Concise description for social context
		url: 'https://www.curnance.com/debit-card', // The URL for sharing
		siteName: 'Curnance', // Site name
		images: [
			{
				url: 'https://curnance.com/icon.png', // Using the consistent brand icon URL
				width: 1200, // Preferred OG width
				height: 630, // Preferred OG height
				alt: 'Curnance Virtual Global Debit Card' // Relevant alt text for the debit card page
			}
		],
		locale: 'en_US', // Language/region
		type: 'website' // Page type (describing a product/service)
	},

	// --- Twitter Card Metadata (for Twitter sharing) ---
	twitter: {
		card: 'summary_large_image', // Card type
		title: 'Curnance Global Debit Card | Shop Online & Pay Securely', // Twitter title
		description:
			'Shop online, pay bills & manage money securely with the Curnance virtual debit card.', // Twitter description
		images: ['https://curnance.com/icon.png'] // Twitter image (same as OG)
		// Optional: Add your site's Twitter handle (e.g., @Curnance)
		// site: '@YourTwitterHandle',
		// Optional: Add the content creator's Twitter handle if relevant
		// creator: '@CreatorTwitterHandle',
	}

	// --- Optional: Application & Appearance ---
	// themeColor: '#1A73E8', // Example: Use Curnance brand color
	// manifest: '/manifest.json',

	// --- Optional: Verification (Usually better placed in the root layout) ---
	// verification: {
	//   google: 'YOUR_GOOGLE_SITE_VERIFICATION_CODE',
	//   // other verification tags...
	// },
};

const whyChooseCards = [
	{
		number: '1',
		title: 'No Physical Card Needed',
		description:
			'Enjoy debit card benefits without carrying a physical card—perfect for online shopping'
	},
	{
		number: '2',
		title: 'Instant Access',
		description:
			'Receive your virtual card details immediately after signing up and start using it right away.'
	},
	{
		number: '3',
		title: 'Enhanced Security',
		description: 'Protect your data with our secure virtual card, reducing fraud risks.'
	}
];

const features = [
	{
		number: '1',
		title: 'Instant Issuance',
		description:
			'Get your virtual debit card instantly after signing up. No need to wait—start using it for online purchases right away',
		image: '/images/debit-img.png',
		imageAlt: 'Instant Issuance'
	},
	{
		number: '2',
		title: 'Easy Management',
		description:
			'Control your virtual debit card with our user-friendly app. View transactions, set spending limits, and manage your funds all in one place',
		image: '/images/debit-img1.png',
		imageAlt: 'Easy Management',
		isReversed: true
	},
	{
		number: '3',
		title: 'Secure Online Transactions',
		description:
			'Enjoy peace of mind with enhanced security features designed for online transactions, including encryption, fraud protection, and instant alerts',
		image: '/images/debit-img2.png',
		imageAlt: 'Peer to Peer Lending Feature'
	}
];

const DebitCard = () => {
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
								Your Global Debit Card, Anytime, Anywhere
							</h1>
							<p className="mt-[30px] text-lg font-medium max-md:text-sm leading-[30px] text-zinc-100 max-md:max-w-full">
								Shop online, pay bills, and manage your money securely with our virtual debit
								card—accessible anytime, anywhere
							</p>
							<button className="gap-2.5 max-md:self-center max-md:mb-8 self-stretch px-2.5 py-3.5 mt-10 max-w-full text-sm font-medium leading-loose text-center text-blue-700 bg-white rounded-md min-h-[50px] w-[180px]">
								Get Started
							</button>
						</div>
						<div className="h-[501px] w-[501px] max-md:h-[336px] max-md:w-[336px]">
							<img loading="lazy" src="/images/card-illustration.png" alt="Earth illustration" />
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
							Our virtual debit card offers more than just convenience; it provides you with instant
							access, enhanced security, and complete control over your online transactions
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
								secure virtual debit card.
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

export default DebitCard;
