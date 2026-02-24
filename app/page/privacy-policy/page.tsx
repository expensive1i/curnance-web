import Footer from '@/app/components/footer';
import Navbar from '@/app/components/navigation';
import React from 'react';

import type { Metadata } from 'next';
export const metadata: Metadata = {
	// --- Core SEO Metadata ---
	title: 'Privacy Policy - Curnance', // Standard, clear title
	description:
		'Review the Curnance Privacy Policy to understand our commitment to data protection and learn how we collect, use, and secure your personal information.', // Enhanced description

	// --- Keywords ---
	keywords: [
		'Curnance',
		'Privacy Policy',
		'data protection',
		'personal information',
		'data privacy',
		'GDPR',
		'user privacy',
		'data security',
		'information usage',
		'cookies policy',
		'data protection Ireland', // Locale-specific keyword
		'GDPR Ireland' // Locale-specific keyword
	],

	// --- URL & Indexing Control ---
	alternates: {
		canonical: 'https://www.curnance.com/privacy-policy' // Canonical URL for this page
	},
	robots: {
		// Privacy Policies are usually indexed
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
		title: 'Privacy Policy - Curnance', // Consistent title for social sharing
		description: 'Learn how Curnance collects, uses, and protects your personal data.', // Concise description for social context
		url: 'https://www.curnance.com/privacy-policy', // The URL for sharing
		siteName: 'Curnance', // Site name
		images: [
			{
				url: 'https://curnance.com/icon.png', // Using the consistent brand icon URL
				width: 1200, // Standard OG width
				height: 630, // Standard OG height
				alt: 'Curnance Privacy Policy Information' // Relevant alt text
			}
		],
		locale: 'en_IE', // Locale set based on context (Dublin, Ireland)
		type: 'article' // Often suitable for policy documents
		// Optional: You might add published or modified time for policies if needed
		// publishedTime: 'YYYY-MM-DDTHH:MM:SSZ', // ISO 8601 format
		// modifiedTime: 'YYYY-MM-DDTHH:MM:SSZ', // ISO 8601 format
	},

	// --- Twitter Card Metadata (for Twitter sharing) ---
	twitter: {
		card: 'summary_large_image', // Card type
		title: 'Privacy Policy - Curnance', // Twitter title
		description: 'Learn how Curnance collects, uses, and protects your personal data.', // Twitter description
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

export default function PrivacyPolicy() {
	return (
		<>
			<Navbar />
			<header className="relative w-full">
				<img
					loading="lazy"
					src="https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9"
					alt="Privacy Policy header"
					className="object-cover w-full h-80 sm:h-96"
				/>
				{/* Gradient overlay instead of flat color */}
				<div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-blue-900/70"></div>

				{/* Better positioned content */}
				<div className="absolute inset-0 flex flex-col items-center justify-center">
					<div className="text-center">
						<h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
						<div className="flex items-center justify-center space-x-2">
							<span className="inline-block w-2 h-2 bg-blue-300 rounded-full"></span>
							<p className="text-lg text-blue-100">Last updated: June 13, 2024</p>
						</div>
					</div>
				</div>
			</header>

			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 text-gray-700">
				{/* Table of Contents - for better navigation */}
				<div className="py-12 hidden md:block">
					<div className="bg-gray-50 rounded-xl shadow-sm p-6 sticky top-24">
						<h2 className="text-xl font-bold text-gray-800 mb-4">Contents</h2>
						<nav className="space-y-1">
							<a
								href="#overview"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								1. Overview
							</a>
							<a
								href="#data-collection"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								2. Data Collection
							</a>
							<a
								href="#marketing"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								3. Marketing and Advertising
							</a>
							<a
								href="#sharing"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								4. Sharing Your Data
							</a>
							<a href="#spam" className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600">
								5. Anti-Spam Policy
							</a>
							<a
								href="#cookies"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								6. Cookies
							</a>
							<a
								href="#third-party"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								7. Third Party Links
							</a>
							<a
								href="#security"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								8. Data Security
							</a>
							<a
								href="#retention"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								9. Data Retention
							</a>
							<a
								href="#international"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								10. International Transfer
							</a>
							<a
								href="#changes"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								11. Changes to Policy
							</a>
							<a href="#rights" className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600">
								12. Your Rights
							</a>
							<a href="#gdpr" className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600">
								13. GDPR Rights
							</a>
							<a
								href="#information"
								className="block py-2 px-3 rounded hover:bg-gray-100 text-blue-600"
							>
								14. Our Information
							</a>
						</nav>
					</div>
				</div>

				{/* Introduction with better typography */}
				<h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
					This Privacy Policy will help you understand how we use, collect, and share your personal
					information
				</h2>

				{/* Styled notice - more attention-grabbing with icon */}
				<div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-lg mb-12">
					<div className="flex">
						<svg
							className="w-6 h-6 text-blue-500 mr-3 flex-shrink-0"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							></path>
						</svg>
						<p className="text-base font-medium text-blue-800">
							By visiting this website and any affiliated to Curnance, including but not limited to
							www.curnance.com and all its social media platforms and mobile applications, you are
							consenting to this privacy policy and any subsequent amendments to this policy. Please
							consult this policy regularly for updated terms.
						</p>
					</div>
				</div>

				{/* Section with improved styling */}
				<section id="overview" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">1. Overview</h2>
					</div>
					<div className="space-y-6 pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">1.1</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								Curnance Proprietary Limited, registration number 2021/688152/07, is a private
								limited liability company duly incorporated in the Republic of South Africa.
								Curnance is committed to protecting your privacy online. The following Privacy
								Policy describes the personal data we collect through this website at curnance.com
								and any affiliated websites or social media platforms (Websites), and Curnance's
								mobile application which is made available to users (App), and what we do with that
								personal data.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">1.2</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								Visitors and any users of the Websites or App are referred to as "user", "you" and
								"your" and Curnance is referred to as "we," "us," and "our." We process personal
								data as a Controller as defined by the European Union's General Data Protection
								Regulation 2016/679 (GDPR). Accessing the Websites or App constitutes use of the
								Websites or App, and by accessing the Websites or App you accept and consent to this
								Privacy Policy. This Privacy Policy applies to all website or App visitors,
								customers and all other users of the Websites or App. By using the Websites or App
								and all their services and content, you agree to this Privacy Policy, without
								modification, and acknowledge that you have read and understand it.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">1.3</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								We reserve the right to change this Privacy Policy, without notice, at our own
								discretion, by posting updates to this statement. You are encouraged to revisit this
								page from time to time in order to stay informed of any changes.
							</p>
						</div>
					</div>
				</section>

				<section id="data-collection" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">
							2. The Data We Collect and How We Use It
						</h2>
					</div>
					<div className="space-y-6 pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">2.1</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								We collect the personal information you voluntarily provide to us, which includes
								your name, e-mail address, and may include, but is not limited to the Client's name,
								address, date of birth, government-issued identification number and document copy,
								photographs of yourself, utility bill and other verification documents required by
								Curnance from time to time, location information, including GPS technology and IP
								address, and transactional information, and any other data you willingly and
								voluntarily provide on this Website or App. This information may be collected by us
								when you subscribe to our newsletter, receive our content, comment on our blog,
								and/or purchase services or online products.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">2.2</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								We collect data from you directly when you fill out a form, purchase a product, or
								communicate with us via email or social media. We also collect data from you when
								you use the Websites. We may collect personal data from third parties such as our
								payment processors, advertising networks, and/or analytics providers. We process and
								make use of your data as outlined below, or through a process reasonably analogous
								to the process set out below.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">2.3</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								We may process data about your use of our Websites or App and services offered on
								our Websites. This may include your IP address, browser type, operating system,
								geographical location, transactional information, account-related information, page
								views, website navigation paths, employer and frequency and/or pattern of your use
								of our website. This data is collected through our analytics tracking systems,
								including Google Analytics. This data is used to analyze the use of our Websites and
								App, to deliver relevant content and advertising, and understand our users. The
								legal basis for processing is our legitimate interest, namely monitoring and
								improving our website, marketing, and services.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">2.4</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								We may process your data that you voluntarily provide on our Websites or App, such
								as names, email addresses, physical addresses, telephone numbers, credit-card
								numbers, and other relevant data as related to purchases of our products and/or
								services or subscription to services or registration in order to receive free
								content and similar services or products. We process this data to supply products
								and/or services to you, as well as to market other relevant goods and services to
								you and the market in general.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">2.5</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								We may process personal information or data you provide us for the purpose of
								subscribing to our email notifications, free content, and/or newsletters, as well as
								communication data that you send to us either through email, social media, or other
								posting and/or communication methods. We process this data for the purposes of
								communicating with you, to deliver relevant website content, and for the purposes of
								sending you marketing, content and/or emails and newsletters. The legal basis for
								this process is consent to our legitimate interests, which is to grow our business
								and keep records which may be needed to pursue or defend a legal action.
							</p>
						</div>
					</div>
				</section>

				<section id="marketing" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">3. Marketing and Advertising</h2>
					</div>
					<div className="space-y-6 pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">3.1</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								The above Data – particularly your name, surname and email address may be used to
								send you or the market in general marketing communications about our business or
								products. The legal basis for this type of processing is either consent or our
								legitimate interests in growing our business. We may send you such communications if
								you requested it and/or if you agreed to receive such communications. You may
								opt-out of such communications at any time through the 'unsubscribe' button in each
								email or by contacting us at{' '}
								<a href="mailto:info@curnance.com" className="text-blue-600 hover:underline">
									info@curnance.com
								</a>
								.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">3.2</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								Any of the above data may be used to deliver advertisements to you, including
								advertisements on Facebook, Instagram, LinkedIn and/or other similar advertisements
								or promotions. We may also use such data to understand the effectiveness of our
								advertising. The legal basis for this type of processing is our legitimate interest
								to grow our business through marketing and advertising.
							</p>
						</div>
					</div>
				</section>

				<section id="sharing" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">4. Sharing Your Personal Data</h2>
					</div>
					<div className="pl-4 border-l border-gray-100">
						<div className="bg-gray-50 p-6 rounded-lg">
							<p className="text-base text-gray-700 leading-relaxed">
								We may share your information with our trusted third parties who provide support in
								running the Websites and the App, including any blog or newsletter, as well as those
								parties and services that help administer our business. We will take reasonable care
								to ensure that your data does not get shared with unknown or unrelated third
								parties. We may disclose your information to payment service providers,
								administrative and marketing providers, business advisors, or third parties if we
								sell or transfer parts of our Company. We will ensure that we take reasonable care
								to contract with third parties to keep your data secure and to respect your privacy
								under the law.
							</p>
						</div>
					</div>
				</section>

				<section id="spam" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">5. Anti-Spam Policy</h2>
					</div>
					<div className="pl-4 border-l border-gray-100">
						<div className="flex p-5 bg-gray-50 rounded-lg">
							<svg
								className="w-6 h-6 text-blue-500 mr-3 flex-shrink-0 mt-1"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
								></path>
							</svg>
							<p className="text-base text-gray-700 leading-relaxed">
								We do not endorse nor support spam in our industry and in the broader market. If you
								opt-in to receive our newsletter, freebies, marketing, or other communications, the
								option to unsubscribe will be included in every email. If we sell or transfer any
								part of our business or assets of our business, certain information about our
								clients or your data may be a part of that sale or transfer. In the event of such a
								sale or transfer which leads to a material change to this Privacy Policy, we will
								take reasonable steps to notify you.
							</p>
						</div>
					</div>
				</section>

				<section id="cookies" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">6. Cookies</h2>
					</div>
					<div className="space-y-6 pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">6.1</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								We use cookies on our Websites to ensure your best user experience. We may send
								cookies, Facebook pixels, and/or other tracking signals to your computer in order to
								uniquely identify your browser and improve the quality of our service and/or
								advertising. We use cookies to identify when you visit our website, to store
								information about your preferences, to personalize the website and/or advertisements
								you may see, and analyze the use of our Websites and better the performance of our
								Websites.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">6.2</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								The term "cookies" refers to small pieces of information that a website sends to
								your computer's hard drive while you are viewing the Website. We may use both
								session cookies (which expire once you close your browser) and persistent cookies
								(which stay on your computer until you delete them). You have the ability to accept
								or decline cookies and tracking signals using your web browser settings. If you
								choose to disable cookies, some areas of the Website may not work properly or at
								all. Our websites may not respond to Do Not Track signals sent by your browser.
							</p>
						</div>
					</div>
				</section>

				<section id="third-party" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">7. Third Party Links</h2>
					</div>
					<div className="pl-4 border-l border-gray-100">
						<div className="bg-gray-50 p-6 rounded-lg">
							<p className="text-base text-gray-700 leading-relaxed">
								This Website or App may contain links to third party websites. Unless otherwise
								stated, this Privacy Policy only covers information that we collect from you on this
								Website. You acknowledge and accept that we are not responsible, for any reason, for
								the privacy policies or practices of third parties or their websites.
							</p>
						</div>
					</div>
				</section>

				<section id="security" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">
							8. Data Security and Breach Response
						</h2>
					</div>
					<div className="space-y-6 pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">8.1</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								We do our best to protect your information from any unauthorized access, misuse, or
								disclosure. We may allow our employees, contractors, and service providers access to
								your personal data, where such persons or entities need to know such data to perform
								business services.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">8.2</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								Should there be a potential breach of personal data, the breach will be identified,
								the scope will be determined, and we will complete a report and/or notify users if
								we are legally required to do so.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">8.3</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								You acknowledge that the personal information you voluntarily share could be
								accessed or tampered with by a third party. You agree that we are not responsible
								for any intercepted information shared through our Website or App without our
								knowledge or permission. Additionally, you release us from any and all claims
								arising out of or related to the use of such intercepted information in any
								unauthorized manner. You agree to notify us of any breach of security or
								unauthorized use of your information.
							</p>
						</div>
					</div>
				</section>

				<section id="retention" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">9. Data Retention and Destruction</h2>
					</div>
					<div className="pl-4 border-l border-gray-100">
						<div className="bg-gray-50 p-6 rounded-lg">
							<p className="text-base text-gray-700 leading-relaxed">
								Personal data that we process for any purpose shall not be kept for longer than is
								necessary to fulfill its collection purpose or to satisfy a legal, business or
								accounting purpose. In some cases, your data may be anonymized for research purposes
								and used indefinitely. If your data no longer meets any of the above criteria,
								personal data will be deleted or otherwise disposed of in a safe and secure manner.
							</p>
						</div>
					</div>
				</section>

				<section id="international" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">10. International Transfer of Data</h2>
					</div>
					<div className="pl-4 border-l border-gray-100">
						<div className="bg-gray-50 p-6 rounded-lg">
							<p className="text-base text-gray-700 leading-relaxed">
								Your data may be transferred to other countries and by using the Websites or App,
								you consent to the transfer of information to countries outside your country of
								residence. If you are located in the European Union, we may store and share your
								personal data with companies located outside of the European Economic Area. Your
								data's security is important, and we will always use reasonable efforts to ensure
								security of your data. You may always request information on how and/or where your
								data is processed and stored.
							</p>
						</div>
					</div>
				</section>

				<section id="changes" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">11. Changes to This Policy</h2>
					</div>
					<div className="pl-4 border-l border-gray-100">
						<div className="bg-gray-50 p-6 rounded-lg">
							<p className="text-base text-gray-700 leading-relaxed">
								You acknowledge and agree that you have reviewed this Privacy Policy and that you
								will continue to review this Policy to be aware of any modifications. We reserve the
								right to update or change our Privacy Policy at any time. If we make any material
								amendments to this Privacy Policy, we will notify you either through the email
								address you have provided us, or by placing a prominent notice on this Website or
								our App.
							</p>
						</div>
					</div>
				</section>

				<section id="rights" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">12. Your Rights</h2>
					</div>
					<div className="pl-4 border-l border-gray-100">
						<div className="bg-gray-50 p-6 rounded-lg">
							<p className="text-base text-gray-700 leading-relaxed">
								Your rights under data protection laws include the right to access, erase, correct,
								restrict, and/or object to our use and processing of your personal data, as well as
								the right to portability of the data. You have the right of confirmation as to how
								and where we process your data. You have the right to withdraw your consent at any
								time by means of unsubscribing from our mailing content or to let us know what
								elements of your consent you would like to withdraw at
								<a href="mailto:info@curnance.com" className="text-blue-600 hover:underline">
									{' '}
									info@curnance.com
								</a>
								. If you consider our processing to infringe data protection laws, you have the
								right to lodge a complaint with the relevant authority.
							</p>
						</div>
					</div>
				</section>

				<section id="gdpr" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">13. Visitors' GDPR Rights</h2>
					</div>
					<div className="space-y-6 pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">13.1</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								If you are within the European Union, you are entitled to certain information and
								have certain rights under the General Data Protection Regulation. Those rights
								include:
							</p>
							<ul className="list-disc pl-8 mt-3 space-y-2 text-base text-gray-700 leading-relaxed">
								<li>
									We will retain any information you choose to provide to us until the earlier of:
									(a) you asking us to delete the information, (b) our decision to cease using our
									existing data providers, or (c) the Company decides that the value in retaining
									the data is outweighed by the costs of retaining it;
								</li>
								<li>
									You have the right to request access to your data that the Company stores and the
									rights to either rectify or erase your personal data;
								</li>
								<li>You have the right to seek restrictions on the processing of your data;</li>
								<li>
									You have the right to object to the processing of your data and the right to the
									portability of your data.
								</li>
							</ul>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">13.2</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								To the extent that you provided consent to the Company's processing of your personal
								data, you have the right to withdraw that consent at any time, without affecting the
								lawfulness of processing based upon consent that occurred prior to your withdrawal
								of consent.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">13.3</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								You have the right to lodge a complaint with a supervisory authority that has
								jurisdiction over issues related to the General Data Protection Regulation.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-8 top-1 flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full">
								<span className="text-sm font-medium text-blue-600">13.4</span>
							</div>
							<p className="text-base text-gray-700 leading-relaxed">
								We require only the information that is reasonably required to enter into a contract
								with you. We will not require you to provide consent for any unnecessary processing
								as a condition of entering into a contract with us.
							</p>
						</div>
					</div>
				</section>

				<section id="information" className="mb-12">
					<div className="flex items-center mb-6">
						<div className="w-1 h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-2xl font-bold text-gray-800">14. Our Information</h2>
					</div>
					<div className="pl-4 border-l border-gray-100">
						<div className="bg-gray-50 p-6 rounded-lg">
							<p className="text-base text-gray-700 leading-relaxed">
								This Website and its affiliated mobile applications are owned by: Curnance
								Proprietary Limited registration no. 2021/688152/07
							</p>
							<p className="text-base text-gray-700 leading-relaxed mt-4">
								If you have any questions or concerns regarding this Privacy Policy, please email us
								at
								<a href="mailto:hello@curnance.com" className="text-blue-600 hover:underline">
									{' '}
									hello@curnance.com
								</a>
							</p>
						</div>
					</div>
				</section>

				{/* Card-style contact section */}
				<div className="mt-16 bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-xl shadow-sm">
					<div className="text-center">
						<svg
							className="w-12 h-12 text-blue-500 mx-auto mb-4"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
							></path>
						</svg>
						<h3 className="text-xl font-bold text-gray-800 mb-3">
							Questions about our Privacy Policy?
						</h3>
						<p className="text-base text-gray-700 mb-4">
							For any questions or concerns regarding this Privacy Policy, please reach out to us.
						</p>
						<a
							href="mailto:hello@curnance.com"
							className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
						>
							Contact us at hello@curnance.com
						</a>
					</div>
				</div>
			</div>

			<Footer />
		</>
	);
}
