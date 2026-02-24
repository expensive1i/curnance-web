'use client';
import Footer from '@/app/components/footer';
import Navbar from '@/app/components/navigation';
import React, { useState } from 'react';

export default function TermsOfUse() {
	// State to handle mobile table of contents toggle
	const [tocOpen, setTocOpen] = useState(false);

	// Definitions data extracted from the document [cite: 2]
	const definitions = [
		{
			term: 'Account',
			definition:
				"means a user profile which the Client creates on Curnance's website or mobile application."
		},
		{ term: 'Agreement', definition: 'means the terms and conditions contained in this document.' },
		{ term: 'Client', definition: 'means a person who creates an Account with Curnance.' },
		{
			term: 'Client Data',
			definition:
				'means any data, file attachments, text, images, reports, Personal Information or any other content, that is uploaded, submitted, transmitted or otherwise made available to Curnance in terms of this Agreement.'
		},
		{
			term: 'Confidential Information',
			definition: 'means all proprietary information as set out in clause 16.6 below.'
		},
		{
			term: 'Content',
			definition:
				"means any data, code, file attachments, text, image, report, Personal Information or any other information that is uploaded or linked to Curnance's Software."
		},
		{
			term: 'Credit Percentage',
			definition:
				'means the Monthly Subscription Fee multiplied by the relevant credit percentage indicated at clause 5.3 below.'
		},
		{
			term: 'Curnance',
			definition:
				'means Curnance Proprietary Limited, registration number 2021/688152/07, a private limited liability company duly incorporated in the Republic of South Africa.'
		},
		{
			term: 'Error',
			definition:
				'means any incorrect functioning of the Service which results in the failure of the Service to operate in compliance with its represented functionalities.'
		},
		{
			term: 'Intellectual Property Rights',
			definition:
				'means copyright, trademarks, patent rights, trade secrets, and any other proprietary rights.'
		},
		{
			term: 'Monthly Subscription Fee',
			definition:
				"means the monthly subscription fee payable by the Client to Curnance on the first day of each month from the date on which a paid Account is created. The monthly subscription fee is payable in full at the rate set out on Curnance's website to mobile application, which you accept by creating an Account."
		},
		{
			term: 'Monthly Invoice',
			definition:
				'means the statement provided by Curnance to the Client for rendering the Services.'
		},
		{
			term: 'Parties',
			definition: 'means the parties to this Agreement, and Party means either one of them.'
		},
		{
			term: 'Personal Information',
			definition:
				"means information personal to the Client, which may include, but is not limited to the Client's name, address, date of birth, government-issued identification number and document copy, photographs of yourself, utility bill and other verification documents required by Curnance from time to time, location information, including GPS technology and IP address, and transactional information of inflow and outflow of payments on the Software."
		},
		{
			term: 'Profile',
			definition:
				"means the Client's Personal Information provided to Curnance during the Client's creation of her Account."
		},
		{
			term: 'Services',
			definition:
				'means the services to be provided by Curnance to the Client in terms of clause 4.3 of this Agreement.'
		},
		{
			term: 'Software',
			definition:
				'means the programs, online currency platform, digital wallet and other operating information tools and platforms provided by Curnance to the Client in terms of this Agreement.'
		}, // [cite: 3]
		{
			term: 'Start Date',
			definition: 'means the date and time on which the Client created an Account.'
		}, // [cite: 3]
		{
			term: 'User',
			definition:
				"means the Client or individual which gains access to the Software and Services through the Client's use of Curnance's software."
		} // [cite: 3]
	];

	// Key Interpretation data extracted from the document [cite: 3]
	const keyInterpretations = [
		{
			term: 'business day',
			definition:
				'means any day other than a Saturday, Sunday or public holiday in South Africa or as gazetted by the government of the Republic of South Africa from time to time.'
		},
		{
			term: 'business hours',
			definition:
				'means the hours from 08h30 to 17h30 South African Standard Time on any business day.'
		},
		{ term: 'days', definition: 'means any calendar day.' },
		{
			term: 'person',
			definition:
				'means any person, company, close corporation, trust, partnership or other entity whether or not having separate legal personality.'
		},
		{
			term: 'week',
			definition: 'means the working calendar week, starting on Monday and ending on Friday.'
		},
		{
			term: 'writing/written',
			definition:
				'means legible writing in English and includes any form of electronic communication including emails and facsimiles, however this excludes any form of electronic communication over WhatsApp or any social media platform.'
		}
	];

	// General Interpretation data extracted from the document [cite: 3]
	const generalInterpretations = [
		{
			term: 'Interpretation of this Agreement',
			definition:
				'Unless otherwise provided, defined terms appearing in this Agreement in title case shall be given their meaning as defined, while the same terms appearing in lower case shall be interpreted in accordance with their plain English meaning.'
		},
		{
			term: 'Calculation of days',
			definition:
				'Unless specifically otherwise provided, any number of days prescribed shall be determined by excluding the first and including the last day or, where the last day falls on a day that is not a business day, the next succeeding business day.'
		},
		{
			term: 'Due dates for performance',
			definition:
				'If the due date for performance of any obligation in terms of this Agreement is a day which is not a business day then (unless otherwise stipulated) the due date for performance of the relevant obligation shall be the immediately succeeding business day.'
		},
		{
			term: 'Equal treatment',
			definition:
				'The rule of construction that this Agreement shall be interpreted against the Party responsible for the drafting of this Agreement, shall not apply.'
		}
	];

	return (
		<>
			<Navbar />
			{/* Hero Header with gradient overlay - made fully responsive */}
			<header className="relative w-full">
				<img
					loading="lazy"
					src="https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9"
					alt="Terms of Use header"
					className="object-cover w-full h-64 sm:h-80 md:h-96"
				/>
				{/* Gradient overlay instead of flat color */}
				<div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-blue-900/70"></div>

				{/* Better positioned content with responsive text sizes */}
				<div className="absolute inset-0 flex flex-col items-center justify-center px-4">
					<div className="text-center">
						<h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-2 md:mb-4">
							Terms of Use and Service
						</h1>
						<div className="flex items-center justify-center space-x-2">
							<span className="inline-block w-2 h-2 bg-blue-300 rounded-full"></span>
							{/* Updated Last Updated Date based on document source [cite: 1] */}
							<p className="text-base md:text-lg text-blue-100">Last updated: November 3, 2021</p>
						</div>
					</div>
				</div>
			</header>

			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24 text-gray-700">
				{/* Mobile TOC toggle button */}
				<button
					onClick={() => setTocOpen(!tocOpen)}
					className="md:hidden w-full mt-8 mb-4 py-3 px-4 flex items-center justify-between bg-blue-50 rounded-lg shadow-sm text-blue-600 font-medium"
				>
					<span>Table of Contents</span>
					<svg
						className={`w-5 h-5 transition-transform duration-200 ${tocOpen ? 'transform rotate-180' : ''}`}
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
					</svg>
				</button>

				{/* Table of Contents - responsive for all devices */}
				<div className={`py-6 ${tocOpen ? 'block' : 'hidden'} md:block`}>
					<div className="bg-gray-50 rounded-xl shadow-sm p-4 md:p-6 md:sticky md:top-24">
						<h2 className="text-lg md:text-xl font-bold text-gray-800 mb-3 md:mb-4">Contents</h2>
						{/* Updated TOC links to match document sections */}
						<nav className="grid grid-cols-1 sm:grid-cols-2 gap-1">
							<a
								href="#definitions"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								1. Definitions
							</a>
							<a
								href="#interpretation"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								2. Key Interpretation
							</a>
							<a
								href="#general-interpretation"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								3. General Interpretation
							</a>
							<a
								href="#introduction"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								4. Introduction
							</a>
							<a
								href="#appointment"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								5. Appointment
							</a>
							<a
								href="#term"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								6. Term and Termination
							</a>
							<a
								href="#terms-of-use"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								7. Terms of Use
							</a>
							<a
								href="#service-uptime"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								8. Service Uptime
							</a>
							<a
								href="#data-collection"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								9. Data Collection & Privacy
							</a>
							<a
								href="#intellectual-property"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								10. Intellectual Property
							</a>
							<a
								href="#limitation"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								11. Limitation of Liability
							</a>
							<a
								href="#breach"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								12. Breach & Dispute Resolution
							</a>
							<a
								href="#force-majeure"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								13. Force Majeure
							</a>
							<a
								href="#independent-advice"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								14. Independent Advice
							</a>
							<a
								href="#applicable-law"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								15. Applicable Law
							</a>
							<a
								href="#general-warranties"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								16. General Warranties
							</a>
							<a
								href="#client-warranties"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								17. Client Warranties
							</a>
							<a
								href="#warranty-disclaimer"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								18. Warranty Disclaimer
							</a>
							<a
								href="#general"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								19. General
							</a>
						</nav>
					</div>
				</div>

				{/* Introduction Alert Box */}
				<div className="bg-blue-50 border-l-4 border-blue-500 p-4 md:p-5 rounded-lg mb-8 md:mb-12 mt-8 md:mt-12">
					<div className="flex">
						<svg
							className="w-5 h-5 md:w-6 md:h-6 text-blue-500 mr-2 md:mr-3 flex-shrink-0 mt-1"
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
						{/* Based on document clause 2.2 [cite: 10, 11] */}
						<p className="text-sm md:text-base font-medium text-blue-800">
							By using Curnance's Software and initiating bank deposits or withdrawals the Client
							agrees to this Agreement and will comply with these terms[cite: 10]. IT IS THE
							CLIENT'S RESPONSIBILITY TO READ AND UNDERSTAND THIS AGREEMENT[cite: 11].
						</p>
					</div>
				</div>

				{/* Section 1: Definitions */}
				<section id="definitions" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">1. Definitions</h2>
					</div>

					<div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
						{/* Mobile-friendly definitions list */}
						<div className="block md:hidden">
							<div className="divide-y divide-gray-200">
								{definitions.map((item, index) => (
									<div key={index} className="p-4 hover:bg-gray-50">
										<h3 className="font-medium text-blue-600 mb-1">{item.term}</h3>
										<p className="text-sm text-gray-700">{item.definition}</p>
									</div>
								))}
							</div>
						</div>

						{/* Desktop table view */}
						<table className="hidden md:table min-w-full divide-y divide-gray-200">
							<tbody className="divide-y divide-gray-200">
								{definitions.map((item, index) => (
									<tr key={index} className="hover:bg-gray-50">
										<td className="px-6 py-4 whitespace-nowrap font-medium text-blue-600 align-top">
											{item.term}
										</td>
										<td className="px-6 py-4 text-gray-700">{item.definition}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</section>

				{/* Section 2: Key Interpretation */}
				<section id="interpretation" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">2. Key Interpretation</h2>
					</div>

					<div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
						{/* Mobile-friendly key interpretation list */}
						<div className="block md:hidden">
							<div className="divide-y divide-gray-200">
								{keyInterpretations.map((item, index) => (
									<div key={index} className="p-4 hover:bg-gray-50">
										<h3 className="font-medium text-blue-600 mb-1">{item.term}</h3>
										<p className="text-sm text-gray-700">{item.definition}</p>
									</div>
								))}
							</div>
						</div>
						{/* Desktop table view */}
						<table className="hidden md:table min-w-full divide-y divide-gray-200">
							<tbody className="divide-y divide-gray-200">
								{keyInterpretations.map((item, index) => (
									<tr key={index} className="hover:bg-gray-50">
										<td className="px-6 py-4 whitespace-nowrap font-medium text-blue-600 align-top">
											{item.term}
										</td>
										<td className="px-6 py-4 text-gray-700">{item.definition}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</section>

				{/* Section 3: General Interpretation */}
				<section id="general-interpretation" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							3. General Interpretation
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{generalInterpretations.map((item, index) => (
							<div key={index} className="relative">
								<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
									<span className="text-xs md:text-sm font-medium text-blue-600">
										3.{index + 1}
									</span>
								</div>
								<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
									<span className="font-medium">{item.term}:</span> {item.definition}
								</p>
							</div>
						))}
					</div>
				</section>

				{/* Section 4: Introduction */}
				<section id="introduction" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">4. Introduction</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">4.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								Curnance is a financial technology services company that provides ease of exchange
								and withdrawal of currency and other exchange instruments for the African and Global
								market[cite: 5].
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">4.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								The Client, the creation of an Account, accepts that Curnance will render the
								Services to the Client per the terms of this Agreement[cite: 6].
							</p>
						</div>
					</div>
				</section>

				{/* Section 5: Appointment */}
				<section id="appointment" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							5. Appointment as Service Provider
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">5.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								With effect from the Start Date and subject to the terms of this Agreement, the
								Client is granted access to Curnance's Software and will be provided with the
								Services in terms of this Agreement[cite: 7]. Curnance is also appointed as a
								service provider to the Client subject to the terms of this Agreement[cite: 8]. No
								partnership, joint venture or formal entity is created by this Agreement[cite: 9].
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">5.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								By using Curnance's Software and initiating bank deposits or withdrawals the Client
								agrees to this Agreement and will comply with these terms[cite: 10].{' '}
								<span className="font-semibold">
									IT IS THE CLIENT'S RESPONSIBILITY TO READ AND UNDERSTAND THIS AGREEMENT[cite: 11].
								</span>
							</p>
						</div>
					</div>
				</section>

				{/* Section 6: Term and Termination */}
				<section id="term" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">6. Term and Termination</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">6.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Term:</span> This Agreement shall be effective so long
								as the Client's Account remains active[cite: 12].
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">6.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Termination at instance of Client:</span> This
								Agreement may be terminated by the Client by the Client suspending or deleting her
								Account[cite: 13].
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">6.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Termination at the instance of Curnance:</span> This
								Agreement may be terminated on notice by Curnance by Curnance delivering a
								termination notice to the Client, addressed to the Client's contact email or address
								set out on its Profile[cite: 14].
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">6.4</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">
									Termination at the instance of a breach of this Agreement:
								</span>{' '}
								Either Party may terminate this Agreement in terms of clause 9 of this
								Agreement[cite: 15].
							</p>
						</div>
					</div>
				</section>

				{/* Section 7: Terms of Use */}
				<section id="terms-of-use" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">7. Terms of Use</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 7.1 Access and Use Rights */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">7.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Access and Use Rights:</span> Subject to the terms and
								conditions of this Agreement, and the Client's compliance with such terms and
								conditions, Curnance grants the Client a limited, global, non-transferable,
								non-exclusive right to access and use the Software for the duration of the term of
								this Agreement[cite: 16].
							</p>
						</div>
						{/* 7.2 Updates or discontinuation */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">7.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">
									Updates or discontinuation of the Software and Service:
								</span>{' '}
								The Client agrees that its decision to subscribe to the Software is not contingent
								on the delivery of any future functional features, or dependant on any oral or
								written comment by Curnance regarding the future functional features of the
								Software[cite: 17]. The Client further acknowledges that Curnance may in its sole
								discretion and without prior notice, update the Software and Services contemplated
								in this Agreement from time to time[cite: 18].
							</p>
						</div>
						{/* 7.3 Services offered */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">7.3</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									<span className="font-medium">Services offered to the Client:</span> As part of
									ensuring the Client's successful use and benefit of the Software, Curnance shall
									provide the following Services to the Client for as long as this Agreement remains
									binding between the Parties[cite: 19]:
								</p>
								<ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										Curnance shall ensure that the Client's Data is backed-up every 30 minutes so
										long as this Agreement is active[cite: 20]; and
									</li>
									<li>
										Curnance shall provide technical support to the Client during business hours by
										means of electronic mail[cite: 21].
									</li>
								</ul>
							</div>
						</div>
						{/* 7.4 Use Restrictions */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">7.4</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									<span className="font-medium">Use Restrictions:</span> The Client or an Affiliate
									or User or any third party may not under any circumstances[cite: 22]:
								</p>
								<ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										use the Software in any other manner save as provided for in this
										Agreement[cite: 23];
									</li>
									<li>
										copy, modify, host, stream, license, sublicense, or resell the Software[cite:
										24];
									</li>
									<li>
										give, sell, rent, lease, disclose, publish, assign, market, resell, display,
										transmit, broadcast, transfer or distribute the Service or any portion
										thereof[cite: 25];
									</li>
									<li>
										enable or allow other entities to use the Software using your account
										information[cite: 26];
									</li>
									<li>
										offer, use, or permit the use of the Services or Software in a computer services
										business, third-party outsourcing service, on a membership or subscription
										basis, on a service bureau basis, on a time-sharing basis, as a part of a hosted
										service, or on behalf of any third party[cite: 27];
									</li>
									<li>
										use the Software to construct any kind of database or dataset or code[cite: 28];
									</li>
									<li>
										access or attempt to access the Software by any means other than the interface
										we provide or authorize[cite: 29];
									</li>
									<li>
										circumvent any access or use restrictions put into place to prevent certain uses
										of the Services or Software[cite: 30];
									</li>
									<li>
										share the Content or otherwise engage in behaviour that violates Curnance's
										Intellectual Property Rights[cite: 31];
									</li>
									<li>
										share or upload any Content that is unlawful, harmful, threatening, obscene,
										violent, abusive, tortious, defamatory, vulgar, lewd, profane, invasive of
										another's privacy, hateful, or otherwise objectionable[cite: 32];
									</li>
									<li>
										attempt to disable, hack, impair, or destroy the Services or Software[cite: 33];
									</li>
									<li>
										upload, transmit, store, or make available any Content, or code that contains
										any viruses, malicious code, malware, or any components designed to harm or
										limit the functionality of the Software[cite: 34];
									</li>
									<li>
										disrupt, interfere with, or inhibit any other User from using the Services or
										Software (such as stalking, intimidation, harassment, or incitement or promotion
										of violence or self-harm)[cite: 35];
									</li>
									<li>
										engage in chain letters, junk mails, pyramid schemes, phishing, spamming,
										fraudulent activities, or other unsolicited messages[cite: 36];
									</li>
									<li>
										place an advertisement of any products or services in the Services except with
										Curnance's prior written approval[cite: 37];
									</li>
									<li>
										use any data mining or similar data gathering and extraction methods in
										connection with the Services or Software, including data scraping for machine
										learning or other purposes[cite: 38];
									</li>
									<li>artificially manipulate or disrupt the Services or Software;</li>
									<li>
										in the context of this Agreement, violate any applicable law whatsoever[cite:
										39].
									</li>
								</ul>
							</div>
						</div>
						{/* 7.5 No Modifications or Reverse Engineering */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">7.5</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									<span className="font-medium">No Modifications or Reverse Engineering:</span>{' '}
									Except as expressly permitted in this Agreement, the Client may not:
								</p>
								<ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										modify, port, adapt, or translate any portion of the Services or Software[cite:
										40];
									</li>
									<li>
										reverse engineer (including but not limited to monitoring or tracking the inputs
										and outputs flowing through a system or an application in order to recreate that
										system), decompile, disassemble, or otherwise attempt to discover, within any
										Service or Software, the source code, data representations or underlying
										algorithms, processes, methods, and any other portion of such Service or
										Software[cite: 41]; or
									</li>
									<li>
										take any action that imposes or may impose (at Curnance's sole discretion) an
										unreasonable or disproportionately large load or software load on Curnance's
										infrastructure that supports Curnance's Software or Service.
									</li>
								</ul>
							</div>
						</div>
					</div>
				</section>

				{/* Section 8: Service Uptime */}
				<section id="service-uptime" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">8. Service Uptime</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 8.1 Uptime Rate and Support */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">8.1</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									Curnance shall ensure a 99.9% uptime rate of the Services with support being
									provided to the Client via the following avenues (Immediate Support Avenues)[cite:
									42]:
								</p>
								<ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										Internal System Support will be by means of a frequently asked questions page
										and troubleshoot manual[cite: 43].
									</li>
									<li>
										Online Support will be by means on an online communication system on the
										Curnance website[cite: 44].
									</li>
								</ul>
							</div>
						</div>
						{/* 8.2 Error Reporting */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">8.2</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									Where the Client experiences an Error and has exhausted the Immediate Support
									Avenues, the Client may contact Curnance by email logging an Error report[cite:
									45]. Depending on the severity of the Error, the following criteria shall apply to
									addressing a Client's issue related to the Service:
								</p>
								<ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										Serious - response within 1 hour: The Service is completely unavailable[cite:
										46].
									</li>
									<li>
										High - response within 24 hours: There are some major functionality Errors with
										the Service which significantly inhibits the ability of the Client to utilise
										the Software[cite: 47].
									</li>
									<li>
										Low - response within 48 hours: There is a minor issue or bug affecting the
										efficient operation of the Service which affects the Client's use of the
										Software[cite: 48].
									</li>
								</ul>
							</div>
						</div>
						{/* 8.3 Service Credit Remedy */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">8.3</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									Only where the Client is not in breach of this Agreement, as a remedy for
									Curnance's Service not being available as a result of an Error after the Client
									has exhausted Curnance's support avenues mentioned at clauses 8.1 and 8.2 as
									defined above, Curnance shall credit Client with the applicable Credit Percentage
									in accordance with the percentages below:
								</p>
								<ul className="list-none space-y-1 text-sm md:text-base text-gray-700 leading-relaxed ml-4">
									<li>Less than 99.9% but greater than or equal to 98% - 5%</li>
									<li>Less than 98% but greater than or equal to 95% - 10%</li>
									<li>Less than 95% but greater than or equal to 90% - 15%</li>
									<li>Less than 90% but greater than or equal to 80% - 20%</li>
									<li>Less than 80% - 30%</li>
								</ul>
							</div>
						</div>
						{/* 8.4 Credit Application */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">8.4</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								Once Curnance has confirmed in writing to the Client the applicable Credit
								Percentage to be applied as a direct result of an Error, the Credit Percentage will
								be set off the Client's immediately following invoice[cite: 49, 50].
							</p>
						</div>
					</div>
				</section>

				{/* Section 9: Data Collection & Privacy */}
				<section id="data-collection" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							9. Data Collection and Data Privacy
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 9.1 Client Data Processing */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">9.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Client Data Processing:</span> The Client retains all
								rights, title, interest and control, in and to the Client Data in the form it was
								submitted to Curnance[cite: 51]. Subject to the Agreement, the Client grants
								Curnance the right to make use of aggregated data derived from Curnance's
								Software[cite: 52]. Such aggregated data will be used on an anonymous basis and
								shall only relate to aggregated or average statistics based on key metrices as
								determined by Curnance[cite: 53].
							</p>
						</div>
						{/* 9.2 Right to Access Client Data */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">9.2</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									The Client further gives Curnance the right to access the Client's Data[cite: 54].
									The Client grants Curnance this right for the following purposes:
								</p>
								<ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										to maintain and provide the Services and Software to the Client[cite: 55];
									</li>
									<li>
										to prevent or address technical or security issues and resolve support
										requests[cite: 56];
									</li>
									<li>
										to investigate when Curnance has a good faith belief that the Client Data is in
										violation of this Agreement[cite: 57];
									</li>
									<li>
										to comply with a valid legal subpoena, request, or other lawful process; and
									</li>
									<li>as expressly permitted in writing by the Client[cite: 58].</li>
								</ul>
							</div>
						</div>
						{/* 9.3 Data Removal on Termination */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">9.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								Upon termination of this Agreement, it is the responsibility of the Client to remove
								or export its Client Data from the Software within 5 business days[cite: 59]. The
								Client will no longer be able to access its data through Curnance's Software
								thereafter[cite: 60]. If the Client is unable to remove or download the data, the
								Client may request Curnance to export the relevant Data and provide it to the Client
								at an additional fee[cite: 61].
							</p>
						</div>
						{/* 9.4 Consent to Process Personal Information */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">9.4</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								By entering into this agreement, the Client consents to Curnance collecting and
								processing its personal information and acknowledges that it is aware of all its
								rights under relevant legislation related to the protection of personal
								information[cite: 62].
							</p>
						</div>
					</div>
				</section>

				{/* Section 10: Intellectual Property */}
				<section id="intellectual-property" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							10. Intellectual Property Rights
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 10.1 Curnance IP */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">10.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Curnance's Intellectual Property relates to:</span>{' '}
								the Service and Software of Curnance, inclusive of materials, such as the Content,
								application programming interface, design, text, editorial materials, informational
								text, photographs, illustrations, audio clips, video clips, artwork and other
								graphic materials, and names, logos, trademarks and services marks, any and all
								related or underlying technology, software codes and process methodology, user
								interface and any modifications, enhancements or derivative works of the foregoing
								(collectively: Curnance IP), are the property of Curnance and may be protected by
								applicable copyright or other intellectual property laws and treaties[cite: 63]. As
								between the Client and Curnance, Curnance retains all right, title and interest,
								including all intellectual property rights, in and to the Curnance IP[cite: 64].
							</p>
						</div>
						{/* 10.2 Client Reference */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">10.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Client Reference:</span> The Client hereby grants
								Curnance the right to use Client's name and logo to identify Client as a User or
								Client of Curnance or the Software on Curnance's website, marketing materials or
								public announcements[cite: 65].
							</p>
						</div>
					</div>
				</section>

				{/* Section 11: Limitation of Liability */}
				<section id="limitation" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							11. Limitation of Liability and Indemnity
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 11.1 Limitation of Liability */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">11.1</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									<span className="font-medium">
										Limitation of Liability | Curnance's liability in terms of this Agreement shall
										be limited to the following:
									</span>
								</p>
								<ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										Curnance will not be held liable by the Client for any damages regardless of
										cause, including losses and damages resulting from loss of use, data,
										reputation, revenue or profits and arising out of or in connection with the
										Client's use of or access to the Services or Software[cite: 66].
									</li>
									<li>
										Curnance's total liability in any matter arising out of or related to the
										Agreement is limited to the aggregate amount that the Client has paid for access
										to the Software during the 12-month period preceding the event giving rise to
										the liability[cite: 67].
									</li>
								</ul>
							</div>
						</div>
						{/* 11.2 Indemnification */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">11.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Indemnification of Curnance |</span> The Client hereby
								indemnifies Curnance and holds Curnance harmless against all and any claims which
								may at any time be made against Curnance in respect of any loss, claim or damage
								which the Client may incur as a result of any of the Client's conduct or omission
								whatsoever[cite: 68].
							</p>
						</div>
					</div>
				</section>

				{/* Section 12: Breach */}
				<section id="breach" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							12. Breach and Dispute Resolution
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 12.1 Breach Procedure */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">12.1</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									If a Party (Defaulting Party) commits any breach of this Agreement the following
									provisions apply:
								</p>
								<ul className="list-decimal list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										The Defaulting Party must remedy such breach within 14 (fourteen) business days
										(Notice Period) of written notice given by the innocent party (Aggrieved Party)
										requiring the breach to be remedied by the Defaulting Party (1st Tier);
									</li>
									<li>
										should the Defaulting Party fail to remedy the breach within the Notice Period,
										contemplated in the 1st Tier, then the Aggrieved Party will be entitled to
										require a senior member of each Party to meet within 14 (fourteen) business
										days, by delivering to the Defaulting Party written notice of such meeting,
										detailing the time and place of the meeting (Meeting Notice) in order to resolve
										the dispute within a reasonable time relative to the severity and substance of
										the dispute (2nd Tier)[cite: 69].
									</li>
								</ul>
							</div>
						</div>
						{/* 12.2 Remedies Post-Procedure */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">12.2</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									Should the Parties not be able to resolve the dispute notwithstanding exhausting
									the 1st Tier and the 2nd Tier, the Aggrieved Party will be entitled to[cite: 70]:
								</p>
								<ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										claim immediate specific performance of any of the Defaulting Party's
										obligations under this Agreement, with or without claiming damages, whether or
										not such obligation has fallen due for performance and to require the Defaulting
										Party to provide security to the satisfaction of the Aggrieved Party for the
										Defaulting Party's obligations[cite: 71]; or
									</li>
									<li>
										to cancel this Agreement, with or without claiming damages, in which case
										written notice of the cancellation shall be given to the Defaulting Party
										(Cancellation Notice), and the cancellation shall take effect on the delivery of
										the Cancellation Notice[cite: 72].
									</li>
								</ul>
							</div>
						</div>
						{/* 12.3 Material Breach */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">12.3</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									Neither Party shall be entitled to cancel this Agreement unless the breach is a
									material breach[cite: 73]. A breach will be deemed to be a material breach if:-
								</p>
								<ul className="list-disc list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										it is capable of being remedied, but is not remedied subsequent to the
										exhausting the 1st Tier and the 2nd Tier[cite: 74]; or
									</li>
									<li>
										only after the 1st Tier is exhausted, the breach is practically incapable of
										being remedied and payment in money would be sufficient compensation for such
										breach and such payment was not forthcoming[cite: 75].
									</li>
								</ul>
							</div>
						</div>
						{/* 12.4 Other Remedies */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">12.4</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								The Aggrieved Party's remedies in terms of this clause are without prejudice to any
								other remedies which the Aggrieved Party may be entitled to in law[cite: 76].
							</p>
						</div>
					</div>
				</section>

				{/* Section 13: Force Majeure */}
				<section id="force-majeure" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">13. Force Majeure</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 13.1 Liability Exclusion */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">13.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								No Party shall be liable to the other for its failure to perform, the defective
								performance or any delay in performing any obligation in terms of this Agreement in
								the event and to the extent that such failure or delay is caused by force
								majeure[cite: 77].
							</p>
						</div>
						{/* 13.2 Definition */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">13.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								For the purpose of this Agreement "force majeure" shall mean any circumstance which
								is beyond the reasonable control of the Party giving notice of force majeure
								(Affected Party) and for which it is not responsible[cite: 78].
							</p>
						</div>
						{/* 13.3 Examples */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">13.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								A "force majeure" event shall include but is not limited to any law which comes into
								operation subsequent to the consent of this Agreement (which law critically affects
								any aspect or matter or issue contained in this Agreement), strikes (whether legal,
								illegal or in sympathy) on the part of all or any employees of either Party (or
								their respective sub-contractors if applicable), all war (whether declared or not),
								revolution, invasion, insurrection, riot, civil commotion, mob violence, sabotage,
								blockade, embargo, boycott, the exercise of military or usurped power, fire,
								explosion, theft, storm, flood, rain, drought, wind, lightning, or any other adverse
								weather condition, loss of electric supply from the national, state, or municipal
								grids[cite: 79], loss of water supply from national, state, or municipal supply
								lines, epidemic, quarantine, major accident, acts or restraints of government
								imposition, or restrictions or embargos on imports or exports[cite: 80].
							</p>
						</div>
						{/* 13.4 Payment Exclusion */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">13.4</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								Notwithstanding the provisions of clause 13.2, the inability to meet any payment
								obligation of this Agreement due to a lack of funds shall in no circumstances be
								treated as an event of force majeure[cite: 81].
							</p>
						</div>
						{/* 13.5 Affected Party Obligations */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">13.5</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									In the event of a force majeure event, the Affected Party shall, subject to
									clauses 13.1 and 13.6 -
								</p>
								<ul className="list-decimal list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										give notice thereof to the other immediately upon the occurrence of an event of
										force majeure[cite: 82];
									</li>
									<li>
										in such notice specify the nature, extent, effect and likely duration of the
										event or circumstance[cite: 83];
									</li>
									<li>
										and keep the notified Party updated as may be reasonably required by the
										notified Party[cite: 84];
									</li>
									<li>
										take all commercially reasonable action to remedy or minimise the consequences
										of such event (and report to the other Party)[cite: 85]; and
									</li>
									<li>
										immediately resume performance of its obligations under this Agreement and
										notify the other Party when performance of the obligation becomes possible
										again[cite: 86].
									</li>
								</ul>
							</div>
						</div>
						{/* 13.6 Termination Right */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">13.6</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								If either Party (Excused Party) is excused by this clause 13 from the performance or
								punctual performance of any obligation for a continuous period of 60 days, the other
								Party may (but shall not be obliged to) at any time thereafter, and provided such
								performance or punctual performance is still excused, terminate this Agreement on 14
								(fourteen) days written notice to the Excused Party[cite: 87, 88]. Should any
								dispute arise in connection with or as a result of such termination, such dispute
								shall be referred to dispute resolution in terms of clause 12[cite: 88].
							</p>
						</div>
					</div>
				</section>

				{/* Section 14: Independent Advice */}
				<section id="independent-advice" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							14. Independent Advice and Benefit of this Agreement
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 14.1 Advice Acknowledgement */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">14.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								Each of the Parties to this Agreement hereby acknowledges and agrees that it has
								been free to secure independent legal and other professional advice as to the nature
								and effect of all of the provisions of this Agreement and that it has either taken
								such independent advice or has dispensed with the necessity of doing so[cite: 89].
							</p>
						</div>
						{/* 14.2 Successors and Assigns */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">14.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								This Agreement will also be for the benefit of and be binding upon the successors in
								title and permitted assigns of the Parties or either of them[cite: 90].
							</p>
						</div>
					</div>
				</section>

				{/* Section 15: Applicable Law */}
				<section id="applicable-law" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							15. Applicable Law and Jurisdiction
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 15.1 Governing Law */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">15.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								This Agreement will in all respects be governed by and construed under the laws of
								the Republic of South Africa[cite: 91].
							</p>
						</div>
						{/* 15.2 Jurisdiction */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">15.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								Subject to clause 12, the Parties hereby consent and submit to the exclusive
								jurisdiction of the High Court of South Africa, Gauteng Division, Johannesburg in
								any dispute arising from or in connection with this Agreement[cite: 92].
							</p>
						</div>
					</div>
				</section>

				{/* Section 16: General Warranties */}
				<section id="general-warranties" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">16. General Warranties</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 16.1 Party Warranties */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">16.1</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									Each of the Parties hereby warrants to and in favour of the other that -
								</p>
								<ul className="list-decimal list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										it has the legal capacity and has taken all necessary corporate action required
										to empower and authorise it and the duly authorised natural persons consenting
										to this Agreement to enter into this Agreement[cite: 93];
									</li>
									<li>
										this Agreement constitutes an agreement valid and binding on it and enforceable
										against it in accordance with its terms[cite: 94];
									</li>
									<li>
										the execution of this Agreement and the performance of its obligations hereunder
										does not and shall not (i) contravene any law or regulation to which that Party
										is subject[cite: 95]; (ii) contravene any provision of that Party's
										constitutional documents; or (iii) conflict with or constitute a breach of any
										of the provisions of any other agreement, obligation, restriction or undertaking
										which is binding on it[cite: 96]; and
									</li>
									<li>
										it is not relying upon any statement or representation by or on behalf of any
										other Party, except those expressly set forth in this Agreement[cite: 97].
									</li>
								</ul>
							</div>
						</div>
						{/* 16.2 Nature of Warranties */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">16.2</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									Each of the representations and warranties given by the Parties in terms of clause
									16.1 shall -
								</p>
								<ul className="list-decimal list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										be a separate warranty and will in no way be limited or restricted by inference
										from the terms of any other warranty or by any other words in this
										Agreement[cite: 98];
									</li>
									<li>
										continue and remain in force notwithstanding the completion of any or all the
										transactions contemplated in this Agreement[cite: 99]; and
									</li>
									<li>
										prima facie be deemed to be material and to be a material representation
										inducing the other Party to enter into this Agreement[cite: 100].
									</li>
								</ul>
							</div>
						</div>
					</div>
				</section>

				{/* Section 17: Client Warranties */}
				<section id="client-warranties" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">17. Client Warranties</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 17.1 Prohibited Content/Use */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">17.1</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									The Client warrants and represents that it will not encourage others to upload,
									transmit or otherwise use in conjunction with the Service and Client Data or any
									User information that:
								</p>
								<ul className="list-decimal list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										exploit or abuse children, including but not limited to images or depictions of
										child abuse or sexual abuse, or that present children in a sexual manner[cite:
										101];
									</li>
									<li>
										infringes our or a third party's intellectual property or other rights,
										including any copyright, trademark, patent, trade secret, moral rights, privacy
										rights of publicity, or any other intellectual property right or proprietary or
										contractual right[cite: 102];
									</li>
									<li>
										is deceptive, fraudulent, illegal, obscene, defamatory, libellous, threatening,
										harmful, pornographic, indecent, harassing, hateful, or otherwise encouraging
										any illegal, tortious or inappropriate conduct[cite: 103]; or
									</li>
									<li>
										attacks or otherwise unlawfully relates to others based on their race,
										ethnicity, national origin, religion, sex, gender, sexual orientation,
										disability, or medical condition[cite: 104].
									</li>
								</ul>
							</div>
						</div>
					</div>
				</section>

				{/* Section 18: Warranty Disclaimer */}
				<section id="warranty-disclaimer" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							18. Curnance Services and Software Warranty Disclaimer
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 18.1 Disclaimer Basis */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">18.1</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									Notwithstanding the terms in this Agreement or any other terms to the contrary:
								</p>
								<ul className="list-decimal list-inside space-y-1 text-sm md:text-base text-gray-700 leading-relaxed">
									<li>
										The Service and Software are provided on an 'as is', 'with all faults' and 'as
										available' basis, and without warranties of any kind[cite: 105]. Curnance
										disclaims any and all representation of any kind, including but not limited to,
										warranties and/or representations of merchantability, functionality, title,
										fitness for a particular purpose and non-infringement, whether express, implied
										or statutory[cite: 106].
									</li>
									<li>
										Curnance and its vendors do not warrant the access to the Service and Software
										and do not warrant that the use thereof, will be uninterrupted, timely, secured,
										error-free, that data will not be lost, that defects will be corrected, or that
										the sites and/or service are free from viruses or other harmful code[cite: 107].
									</li>
									<li>
										Curnance further disclaims, and the Client agrees to hold Curnance harmless in
										relation to, any and all liability or responsibility for any delays, failures,
										interceptions, alterations, loss or other damages that the Client and/or the
										Client's Data may suffer, that is beyond Curnance's control[cite: 108].
									</li>
								</ul>
							</div>
						</div>
					</div>
				</section>

				{/* Section 19: General */}
				<section id="general" className="mb-8 md:mb-12 scroll-mt-20">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">19. General</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						{/* 19.1 Whole Agreement */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">19.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Whole Agreement |</span> This Agreement and its
								annexures constitute the whole of the agreement between the Parties relating to the
								matters dealt with herein and, save to the extent otherwise provided herein, no
								undertaking, representation, term or condition relating to the subject matter of
								this Agreement not incorporated in this Agreement shall be binding on either of the
								Parties[cite: 109].
							</p>
						</div>
						{/* 19.2 Automatic Renewal */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">19.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Automatic Renewal |</span> To ensure minimal
								disruption to the Client's use of the Software, this Agreement shall automatically
								renew on a monthly basis unless terminated in terms of clause 6. Accordingly, unless
								either Party terminates this Agreement Curnance will automatically charge the Client
								at the Monthly Subscription Fee[cite: 110].
							</p>
						</div>
						{/* 19.3 Novation */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">19.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Novation of Previous Agreements |</span> This
								Agreement and its annexures (if any) hereby replace and substitute all previous
								agreements entered into between the Parties of the same substance and general
								content, and renders such previous agreements of no force nor effect[cite: 111].
							</p>
						</div>
						{/* 19.4 Variations */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">19.4</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Variations |</span> Variations, additions, amendments
								or changes to this Agreement will be required from time to time which may relate to
								the addition of new functions or features to the Service, technical adjustments,
								typos or error fixing, for legal or regulatory reasons or for any other reasons as
								Curnance may deem necessary, at Curnance's sole discretion[cite: 112]. Such
								variations, amendments or changes to this Agreement may thus be made on by Curnance
								on notice to the Client[cite: 113]. The Client's continued use of the Service after
								the changes have been implemented will constitute the Client's acceptance of the
								amended Agreement[cite: 114].
							</p>
						</div>
						{/* 19.5 Language Conflict */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">19.5</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">
									Conflict between English version and translated versions |
								</span>{' '}
								This Agreement may be translated into languages other than English for a client's
								convenience[cite: 115]. Should there be any conflict between the interpretation of
								the non-English version and this Agreement, this Agreement, which is in English,
								shall prevail[cite: 116].
							</p>
						</div>
						{/* 19.6 Confidential Information */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">19.6</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Confidential Information |</span> Proprietary
								information pertaining to a Party and its business, including but not limited to (i)
								all information that has commercial value and is not available to the public[cite:
								117]; (ii) all information marked "confidential" or which is otherwise notified or
								identified as being confidential at the time of disclosure[cite: 118]; (iii) lists
								of all information relating to customers or prospective customers[cite: 119]; (iv)
								lists of or information relating to suppliers or prospective suppliers[cite: 120];
								(v) information relating to the businesses of the other Party, including but not
								limited to administrative, financial, marketing and accounting activities, planning,
								operations, processes, strategies and business structures[cite: 121]; (vi)
								contractual relationships between customers, suppliers, business associates and
								other persons, including financial relationships[cite: 122]; (vii) markets or market
								areas within which the other Party operates or intends to operate[cite: 123]; (viii)
								executive staff and employee details, including but not limited to numbers, terms of
								employment, remuneration and incentive schemes[cite: 124].
							</p>
						</div>
						{/* 19.7 Severability */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">19.7</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Provisions Severable |</span> All provisions and
								clauses of this Agreement are, notwithstanding the manner in which they are grouped
								together or linked grammatically, severable from each other[cite: 125]. The Parties
								declare that it is their intention that this Agreement would be executed without
								such unenforceable provision if they were aware of such unenforceability at the time
								of execution hereof[cite: 126]. The Parties further acknowledge that should the
								provisions of any annexures to this Agreement become outdated or replaced, the
								provisions of the rest of the Agreement will remain enforceable[cite: 127].
							</p>
						</div>
						{/* 19.8 Survival */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">19.8</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">
									Continuing Effectiveness of Certain Provisions |
								</span>{' '}
								The expiration or termination of this Agreement shall not affect provisions of this
								Agreement where it is expressly provided that they will operate after any such
								expiration or termination or which of necessity must continue to have effect after
								such expiration or termination, notwithstanding that the clauses themselves do not
								expressly provide for this[cite: 128].
							</p>
						</div>
						{/* 19.9 Consent */}
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">19.9</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Consent |</span> The Client agrees to these terms when
								creating an Account, the process of which requires the Client to check a box
								acknowledging her consent to this Agreement.
							</p>
						</div>
					</div>
				</section>

				{/* Card-style contact section - made responsive */}
				<div className="mt-8 md:mt-16 bg-gradient-to-r from-blue-50 to-blue-100 p-6 md:p-8 rounded-xl shadow-sm">
					<div className="text-center">
						<svg
							className="w-10 h-10 md:w-12 md:h-12 text-blue-500 mx-auto mb-3 md:mb-4"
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
						<h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 md:mb-3">
							Questions about our Terms of Service?
						</h3>
						<p className="text-sm md:text-base text-gray-700 mb-4">
							For any questions or concerns regarding this Agreement, please reach out to us.
						</p>
						<a
							href="mailto:hello@curnance.com"
							className="inline-flex items-center justify-center px-4 py-2 md:px-5 md:py-3 border border-transparent text-sm md:text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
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
