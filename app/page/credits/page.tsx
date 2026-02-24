import AppDownload from '@/app/components/app-download';
import Footer from '@/app/components/footer';
import Navbar from '@/app/components/navigation';
import { Feature } from '@/app/components/services/feature';
import { ServiceCard } from '@/app/components/services/services-card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	// --- Core SEO Metadata ---
	title: 'Curnance Credit Services | Loans, Credit Building & P2P Lending', // Enhanced title
	description:
		'Discover Curnance credit solutions: build credit history as a new migrant, access quick loans, and participate in peer-to-peer (P2P) lending. Manage your finances globally.', // Enhanced description

	// --- Keywords ---
	keywords: [
		'Curnance',
		'credit services',
		'credit building',
		'migrant credit history',
		'quick loans',
		'personal loans',
		'peer-to-peer lending',
		'P2P lending',
		'borrow money',
		'lend money',
		'fintech Africa',
		'financial access',
		'credit score Ireland', // Added locale specific keyword
		'loans Ireland' // Added locale specific keyword
	],

	// --- URL & Indexing Control ---
	alternates: {
		canonical: 'https://www.curnance.com/credits' // Canonical URL for the credits page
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
		title: 'Curnance Credit Services | Loans, Credit Building & P2P Lending', // Consistent title for social sharing
		description:
			'Explore credit building for migrants, quick loans, and P2P lending with Curnance.', // Concise description for social context
		url: 'https://www.curnance.com/credits', // The URL for sharing
		siteName: 'Curnance', // Site name
		images: [
			{
				url: 'https://curnance.com/icon.png', // Using the consistent brand icon URL
				width: 1200, // Standard OG width
				height: 630, // Standard OG height
				alt: 'Curnance Credit and Lending Services' // Relevant alt text for the credits page
			}
		],
		locale: 'en_IE', // Set based on context (Dublin, Ireland) - adjust if targeting differently
		type: 'website' // Describes a service/product category
	},

	// --- Twitter Card Metadata (for Twitter sharing) ---
	twitter: {
		card: 'summary_large_image', // Card type
		title: 'Curnance Credit Services | Loans, Credit Building & P2P Lending', // Twitter title
		description:
			'Explore credit building for migrants, quick loans, and P2P lending with Curnance.', // Twitter description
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
		title: 'Global reach',
		description: 'We offer tailored financial support with services adapted to your location'
	},
	{
		number: '2',
		title: 'Tailored solutions',
		description: 'We customize financial solutions to fit your unique needs'
	},
	{
		number: '3',
		title: 'Exceptional support',
		description:
			'Our customer service team is here to help you with any questions or support you need.'
	}
];

const features = [
	{
		number: '1',
		title: 'Build Credit History as a New Migrant',
		description:
			'Moving to a new country is exciting but challenging, especially when it comes to building credit. We are here to help you start on the right foot with credit options designed for new migrants',
		image:
			'https://cdn.builder.io/api/v1/image/assets/TEMP/c9b50682c7b444f6682c8e74265784df69fb5444dfab76fcad492c750c7f1efc?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9',
		imageAlt: 'Credit History Building Feature'
	},
	{
		number: '2',
		title: 'Get quick loans from your friends',
		description:
			'Need Cash Fast? Get Quick Loans from Your Friends – Simple, Secure, and Instant. Borrow what you need with just a few taps',
		image:
			'https://cdn.builder.io/api/v1/image/assets/TEMP/c7d4ba80cf9bd1d47ee72ccf848e7e7cf410a420c9901124712930c17f158d93?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9',
		imageAlt: 'Quick Loans Feature',
		isReversed: true
	},
	{
		number: '3',
		title: 'Access Peer to Peer Lending platform',
		description:
			'Connect directly with individual lenders through our Peer-to-Peer Lending platform, offering you personalized loan options and potentially lower rates',
		image:
			'https://cdn.builder.io/api/v1/image/assets/TEMP/e8edfa77623b55994fc81a738d5d1a23d6bb94a513d8fa5c4caf9aeb82f5565a?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9',
		imageAlt: 'Peer to Peer Lending Feature'
	},
	{
		number: '4',
		title: 'Get quick loans from Curnance',
		description:
			'Get Quick Loans from Curnance – Fast, Easy, and Reliable. Access the funds you need, when you need them',
		image: '/images/curnance-loan.png',
		imageAlt: 'Get quick loans from Curnance',
		isReversed: true
	}
];

const CreditsService = () => {
	return (
		<>
			<Navbar />
			<main className="flex overflow-hidden flex-col items-center bg-white">
				<header className="flex relative flex-col items-center w-full max-md:pb-[100px] max-md:max-w-full">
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
								Access Credit from Anywhere in the World
							</h1>
							<p className="mt-[30px] text-lg font-medium max-md:text-sm leading-[30px] text-zinc-100 max-md:max-w-full">
								Get the financial support you need, no matter where you are. Seamless, secure, and
								tailored to your needs
							</p>
							<button className="gap-2.5 max-md:self-center max-md:mb-8 self-stretch px-2.5 py-3.5 mt-10 max-w-full text-sm font-medium leading-loose text-center text-blue-700 bg-white rounded-md min-h-[50px] w-[180px]">
								Get Started
							</button>
						</div>
						<div className="h-[501px] w-[501px] max-md:h-[336px] max-md:w-[336px]">
							<img loading="lazy" src="/images/earth-illustration.png" alt="Earth illustration" />
						</div>
					</section>
				</header>

				{/* Features Section */}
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
								Access secure financial support, tailored to you—anytime, anywhere. Join us and
								simplify your finances.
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

export default CreditsService;
