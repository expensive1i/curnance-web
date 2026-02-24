import Navbar from '@/app/components/navigation';
import Footer from '@/app/components/footer';
import AppDownload from '@/app/components/app-download';
import { Metadata } from 'next';

import AboutHero from '@/app/components/about/hero';
import MissionVision from '@/app/components/about/mission-vision';
import CoreValues from '@/app/components/about/core-values';
import ProductOverview from '@/app/components/about/product-overview';
import CompanyBackground from '@/app/components/about/company-background';
import AboutCTA from '@/app/components/about/cta';

export const metadata: Metadata = {
	// --- Core SEO Metadata ---
	title: 'About Us - Curnance | Mission, Vision & Team',
	description:
		"Discover Curnance's mission to build a borderless financial platform for Africa and beyond. Learn about our vision, values, and the dedicated team driving financial inclusion.",

	// --- Keywords ---
	keywords: [
		'Curnance',
		'About Us',
		'fintech Africa',
		'borderless finance',
		'financial platform',
		'mission',
		'vision',
		'values',
		'team',
		'financial inclusion',
		'cross-border payments',
		'remittance Africa'
	],

	// --- URL & Indexing Control ---
	alternates: {
		canonical: 'https://www.curnance.com/about-us'
	},
	robots: {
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
		title: 'About Us - Curnance | Mission, Vision & Team',
		description:
			"Discover Curnance's mission to build a borderless financial platform for Africa and beyond.",
		url: 'https://www.curnance.com/about-us',
		siteName: 'Curnance',
		images: [
			{
				url: 'https://curnance.com/icon.png', // Using the provided icon URL
				width: 1200, // Preferred width for OG (platform may adapt the icon)
				height: 630, // Preferred height for OG (platform may adapt the icon)
				alt: 'Curnance Logo' // Descriptive alt text for the image
			}
		],
		locale: 'en_US',
		type: 'website'
	},

	// --- Twitter Card Metadata (for Twitter sharing) ---
	twitter: {
		card: 'summary_large_image',
		title: 'About Us - Curnance | Mission, Vision & Team',
		description:
			"Discover Curnance's mission to build a borderless financial platform for Africa and beyond.",
		images: ['https://curnance.com/icon.png'] // Using the provided icon UR
	}
};

const AboutUs = () => {
	return (
		<>
			<Navbar />
			<main className="flex overflow-hidden flex-col items-center bg-white">
				<AboutHero />
				<CompanyBackground />
				<MissionVision />

				<ProductOverview />
				<CoreValues />
			
			
				<AboutCTA />
				<AppDownload />
			</main>
			<Footer />
		</>
	);
};

export default AboutUs;
