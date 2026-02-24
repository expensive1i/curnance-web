import Navbar from '@/app/components/navigation';
import Footer from '@/app/components/footer';
import NINRegistrationClient from './NINRegistrationClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	// --- Core SEO Metadata ---
	title: 'NIN Registration | Official National Identity Number Registration',
	description:
		'Get your National Identity Number (NIN) quickly and securely through our official registration portal. Fast, reliable, and government-approved service.',
	keywords: [
		'NIN Registration south africa',
		'National Identity Number',
		'NIN Nigeria',
		'Identity Registration',
		'NIMC Registration',
		'National ID',
		'National ID South Africa',
		'Identity Number',
		'Government ID',
		'Digital Identity',
		'Biometric Registration'
	],

	// --- URL & Indexing Control ---
	alternates: {
		canonical: 'https://www.curnance.com/nin-registration'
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

	// --- Open Graph Metadata ---
	openGraph: {
		title: 'NIN Registration | Official National Identity Number Registration',
		description:
			'Get your National Identity Number (NIN) quickly and securely through our official registration portal.',
		url: 'https://www.curnance.com/nin-registration',
		siteName: 'Curnance',
		images: [
			{
				url: 'https://curnance.com/icon.png',
				width: 1200,
				height: 630,
				alt: 'NIN Registration Service'
			}
		],
		locale: 'en_NG',
		type: 'website'
	},

	// --- Twitter Card Metadata ---
	twitter: {
		card: 'summary_large_image',
		title: 'NIN Registration | Official National Identity Number Registration',
		description:
			'Get your National Identity Number (NIN) quickly and securely through our official registration portal.',
		images: ['https://curnance.com/icon.png']
	}
};

const NINRegistration = () => {
	return (
		<>
			<Navbar />
			<NINRegistrationClient />
			<Footer />
		</>
	);
};

export default NINRegistration; 