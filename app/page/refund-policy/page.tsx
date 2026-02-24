'use client';
import Footer from '@/app/components/footer';
import Navbar from '@/app/components/navigation';
import { NextSeo } from 'next-seo';
import React, { useState } from 'react';

export default function RefundPolicy() {
	// State to handle mobile table of contents toggle
	const [tocOpen, setTocOpen] = useState(false);

	return (
		<>
			<Navbar />
			{/* Hero Header with gradient overlay */}
			<header className="relative w-full">
				<img
					loading="lazy"
					src="https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9"
					alt="Refund Policy header"
					className="object-cover w-full h-64 sm:h-80 md:h-96"
				/>
				{/* Gradient overlay instead of flat color */}
				<div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 to-blue-900/70"></div>

				{/* Better positioned content with responsive text sizes */}
				<div className="absolute inset-0 flex flex-col items-center justify-center px-4">
					<div className="text-center">
						<h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-2 md:mb-4">
							Refund Policy
						</h1>
						<div className="flex items-center justify-center space-x-2">
							<span className="inline-block w-2 h-2 bg-blue-300 rounded-full"></span>
							<p className="text-base md:text-lg text-blue-100">Last updated: June 13, 2024</p>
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
						<nav className="grid grid-cols-1 sm:grid-cols-2 gap-1">
							<a
								href="#introduction"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								1. Introduction
							</a>
							<a
								href="#eligibility"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								2. Eligibility for Refunds
							</a>
							<a
								href="#process"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								3. Refund Process
							</a>
							<a
								href="#timeframes"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								4. Timeframes
							</a>
							<a
								href="#exceptions"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								5. Exceptions
							</a>
							<a
								href="#cancellations"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								6. Subscription Cancellations
							</a>
							<a
								href="#payment-methods"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								7. Payment Methods
							</a>
							<a
								href="#disputes"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								8. Disputes & Resolution
							</a>
							<a
								href="#compliance"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								9. Legal Compliance
							</a>
							<a
								href="#contact"
								className="py-2 px-3 rounded hover:bg-gray-100 text-blue-600 text-sm md:text-base"
							>
								10. Contact Information
							</a>
						</nav>
					</div>
				</div>

				{/* Introduction with better typography - responsive padding */}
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
						<p className="text-sm md:text-base font-medium text-blue-800">
							This Refund Policy outlines the procedures and conditions under which Curnance
							provides refunds. By using our services, you agree to the terms of this policy. Please
							read it carefully.
						</p>
					</div>
				</div>

				{/* Introduction Section */}
				<section id="introduction" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">1. Introduction</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">1.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								Curnance is committed to maintaining a fair and transparent approach to refunds.
								This policy applies to all services, subscription fees, and transaction fees paid to
								Curnance.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">1.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								While we strive to provide the highest quality service, we understand that there may
								be instances where a refund is appropriate. This policy outlines the circumstances
								under which refunds may be issued and the processes for requesting them.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">1.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								This policy should be read in conjunction with our Terms of Service, which may
								contain additional provisions related to refunds and cancellations.
							</p>
						</div>
					</div>
				</section>

				{/* Eligibility Section */}
				<section id="eligibility" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							2. Eligibility for Refunds
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">2.1</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									<span className="font-medium">Service Issues</span>: Refunds may be eligible in
									cases where:
								</p>
								<ul className="list-disc pl-5 space-y-1 text-sm md:text-base text-gray-700">
									<li>
										A technical error on our part resulted in duplicate charges or incorrect
										amounts.
									</li>
									<li>
										The service failed to perform as explicitly promised in our service description.
									</li>
								</ul>
							</div>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">2.2</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									<span className="font-medium">Subscription Fees</span>: May be eligible for
									partial refunds based on:
								</p>
								<ul className="list-disc pl-5 space-y-1 text-sm md:text-base text-gray-700">
									<li>Time elapsed in the billing cycle.</li>
									<li>Usage of services during the active period.</li>
									<li>Compliance with cancellation procedures.</li>
								</ul>
							</div>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">2.3</span>
							</div>
							<div className="pl-2">
								<p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
									<span className="font-medium">Transaction Fees</span>: May be refundable when:
								</p>
								<ul className="list-disc pl-5 space-y-1 text-sm md:text-base text-gray-700">
									<li>A transaction failed but the fee was still charged.</li>
									<li>The transaction was erroneously processed multiple times.</li>
									<li>An unauthorized transaction occurred (subject to investigation).</li>
								</ul>
							</div>
						</div>
					</div>
				</section>

				{/* Refund Process Section */}
				<section id="process" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">3. Refund Process</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">3.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Submission of Request</span>: To request a refund,
								clients must submit a formal request through our support portal or via email to
								support@curnance.com, including their account information, transaction details, and
								reason for the refund request.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">3.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Documentation</span>: Clients may be required to
								provide supporting documentation or evidence to substantiate their refund claim.
								This could include transaction receipts, correspondence regarding service issues, or
								other relevant materials.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">3.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Review Process</span>: All refund requests undergo a
								review process by our customer support team. This process may include verification
								of account status, transaction history, service usage, and the specific
								circumstances of the request.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">3.4</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Decision Communication</span>: Clients will be
								notified of the decision regarding their refund request via email. If approved,
								details about the refund amount and processing timeline will be provided. If denied,
								a explanation will be provided along with any applicable appeal options.
							</p>
						</div>
					</div>
				</section>

				{/* Timeframes Section */}
				<section id="timeframes" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">4. Timeframes</h2>
					</div>

					<div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden mb-6">
						<div className="block md:hidden">
							{/* Mobile-friendly timeframes list */}
							<div className="divide-y divide-gray-200">
								<div className="p-4 hover:bg-gray-50">
									<h3 className="font-medium text-blue-600 mb-1">Request Submission</h3>
									<p className="text-sm text-gray-700">
										Refund requests must be submitted within 30 days of the transaction date or
										discovery of the issue, whichever is later.
									</p>
								</div>
								<div className="p-4 hover:bg-gray-50">
									<h3 className="font-medium text-blue-600 mb-1">Review Period</h3>
									<p className="text-sm text-gray-700">
										Curnance will review and respond to refund requests within 5-7 business days
										from the date of submission.
									</p>
								</div>
								<div className="p-4 hover:bg-gray-50">
									<h3 className="font-medium text-blue-600 mb-1">Processing Time</h3>
									<p className="text-sm text-gray-700">
										Once approved, refunds will be processed within 10 business days. The actual
										receipt of funds depends on the payment method and financial institutions
										involved.
									</p>
								</div>
								<div className="p-4 hover:bg-gray-50">
									<h3 className="font-medium text-blue-600 mb-1">Appeal Window</h3>
									<p className="text-sm text-gray-700">
										If a refund request is denied, clients have 14 days to submit an appeal with
										additional information or clarification.
									</p>
								</div>
							</div>
						</div>

						{/* Desktop table view */}
						<table className="hidden md:table min-w-full divide-y divide-gray-200">
							<tbody className="divide-y divide-gray-200">
								<tr className="hover:bg-gray-50">
									<td className="px-6 py-4 whitespace-nowrap font-medium text-blue-600">
										Request Submission
									</td>
									<td className="px-6 py-4 text-gray-700">
										Refund requests must be submitted within 30 days of the transaction date or
										discovery of the issue, whichever is later.
									</td>
								</tr>
								<tr className="hover:bg-gray-50">
									<td className="px-6 py-4 whitespace-nowrap font-medium text-blue-600">
										Review Period
									</td>
									<td className="px-6 py-4 text-gray-700">
										Curnance will review and respond to refund requests within 5-7 business days
										from the date of submission.
									</td>
								</tr>
								<tr className="hover:bg-gray-50">
									<td className="px-6 py-4 whitespace-nowrap font-medium text-blue-600">
										Processing Time
									</td>
									<td className="px-6 py-4 text-gray-700">
										Once approved, refunds will be processed within 10 business days. The actual
										receipt of funds depends on the payment method and financial institutions
										involved.
									</td>
								</tr>
								<tr className="hover:bg-gray-50">
									<td className="px-6 py-4 whitespace-nowrap font-medium text-blue-600">
										Appeal Window
									</td>
									<td className="px-6 py-4 text-gray-700">
										If a refund request is denied, clients have 14 days to submit an appeal with
										additional information or clarification.
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</section>

				{/* Exceptions Section */}
				<section id="exceptions" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">5. Exceptions</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">5.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Non-Refundable Items</span>: The following are
								generally not eligible for refunds:
							</p>
							<ul className="list-disc pl-8 space-y-1 text-sm md:text-base text-gray-700 mt-2">
								<li>Transaction fees for completed and successful transactions</li>
								<li>Service fees for services that have been fully rendered</li>
								<li>Currency exchange rate differences or market fluctuations</li>
								<li>Third-party charges or fees outside of Curnance's control</li>
							</ul>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">5.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">User Error</span>: Refunds are typically not provided
								for issues resulting from user error, including but not limited to:
							</p>
							<ul className="list-disc pl-8 space-y-1 text-sm md:text-base text-gray-700 mt-2">
								<li>Incorrect recipient information provided by the client</li>
								<li>
									Misunderstanding of service features or limitations clearly stated in our
									documentation
								</li>
								<li>Failure to follow published guidelines or instructions</li>
							</ul>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">5.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Special Circumstances</span>: In exceptional cases,
								Curnance may consider refunds outside of standard eligibility criteria at its sole
								discretion, such as:
							</p>
							<ul className="list-disc pl-8 space-y-1 text-sm md:text-base text-gray-700 mt-2">
								<li>Extraordinary technical failures affecting multiple users</li>
								<li>Force majeure events impacting service delivery</li>
								<li>Demonstrated hardship cases (subject to management approval)</li>
							</ul>
						</div>
					</div>
				</section>

				{/* Subscription Cancellations Section */}
				<section id="cancellations" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							6. Subscription Cancellations
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">6.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Cancellation Procedure</span>: Clients wishing to
								cancel their subscription must do so through their account settings or by contacting
								customer support. Cancellations must be completed at least 48 hours before the next
								billing cycle to avoid charges.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">6.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Pro-rated Refunds</span>: For subscription
								cancellations, refunds are generally pro-rated based on the unused portion of the
								service period, less any applicable administrative fees. No refunds are issued for
								partially used months unless otherwise specified in promotional terms.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">6.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Service Access</span>: Upon cancellation, access to
								premium features will continue until the end of the current billing period. No
								further charges will be applied unless the subscription is reactivated.
							</p>
						</div>
					</div>
				</section>

				{/* Payment Methods Section */}
				<section id="payment-methods" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">7. Payment Methods</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">7.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Refund Method</span>: Refunds will typically be
								processed using the same payment method used for the original transaction. If the
								original payment method is no longer available or valid, alternative arrangements
								may be discussed.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">7.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Currency</span>: Refunds will be issued in the same
								currency as the original payment. Any currency conversion costs or fluctuations are
								the responsibility of the client.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">7.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Third-Party Processors</span>: For payments processed
								through third-party payment processors, refunds may be subject to the policies and
								timeframes of these processors in addition to Curnance's policies.
							</p>
						</div>
					</div>
				</section>

				{/* Disputes & Resolution Section */}
				<section id="disputes" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">
							8. Disputes & Resolution
						</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">8.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Appeals Process</span>: If a refund request is denied
								and the client wishes to appeal, they must submit a written appeal to our customer
								support team within 14 days, providing additional information or clarification that
								addresses the reason for denial.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">8.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Escalation</span>: If a client is dissatisfied with
								the outcome of their appeal, they may request escalation to a senior customer
								support representative or manager for further review.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">8.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Final Decision</span>: All decisions made by
								Curnance's management regarding refunds after the appeal process are considered
								final. However, this does not preclude the client's rights to pursue other legal
								remedies available to them.
							</p>
						</div>
					</div>
				</section>

				{/* Legal Compliance Section */}
				<section id="compliance" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">9. Legal Compliance</h2>
					</div>
					<div className="space-y-4 md:space-y-6 pl-3 md:pl-4 border-l border-gray-100">
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">9.1</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Consumer Protection</span>: This Refund Policy is
								intended to comply with applicable consumer protection laws and regulations in the
								Republic of South Africa and other jurisdictions where Curnance operates.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">9.2</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Governing Law</span>: This policy is governed by the
								laws of the Republic of South Africa. Any disputes arising from this policy will be
								subject to the jurisdiction of South African courts.
							</p>
						</div>
						<div className="relative">
							<div className="absolute -left-6 md:-left-8 top-1 flex items-center justify-center w-5 h-5 md:w-6 md:h-6 bg-blue-100 rounded-full">
								<span className="text-xs md:text-sm font-medium text-blue-600">9.3</span>
							</div>
							<p className="text-sm md:text-base text-gray-700 leading-relaxed pl-2">
								<span className="font-medium">Statutory Rights</span>: Nothing in this policy
								affects the statutory rights of consumers that cannot be waived or limited by
								contract.
							</p>
						</div>
					</div>
				</section>

				{/* Contact Information Section */}
				<section id="contact" className="mb-8 md:mb-12">
					<div className="flex items-center mb-4 md:mb-6">
						<div className="w-1 h-6 md:h-8 bg-blue-500 rounded mr-3"></div>
						<h2 className="text-xl md:text-2xl font-bold text-gray-800">10. Contact Information</h2>
					</div>
					<div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 md:p-8">
						<p className="text-sm md:text-base text-gray-700 mb-6">
							For any questions or concerns regarding this Refund Policy or to submit a refund
							request, please contact us using the following methods:
						</p>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
							<div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
								<div className="flex items-center mb-3">
									<svg
										className="w-5 h-5 text-blue-500 mr-2"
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
									<h3 className="text-base md:text-lg font-medium text-gray-800">Email Support</h3>
								</div>
								<p className="text-sm md:text-base text-gray-700 mb-2">
									For refund requests and general inquiries:
								</p>
								<a
									href="mailto:support@curnance.com"
									className="text-sm md:text-base text-blue-600 font-medium"
								>
									support@curnance.com
								</a>
							</div>

							<div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
								<div className="flex items-center mb-3">
									<svg
										className="w-5 h-5 text-blue-500 mr-2"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth="2"
											d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
										></path>
									</svg>
									<h3 className="text-base md:text-lg font-medium text-gray-800">Support Portal</h3>
								</div>
								<p className="text-sm md:text-base text-gray-700 mb-2">
									Submit requests through our portal:
								</p>
								<a
									href="https://support.curnance.com"
									className="text-sm md:text-base text-blue-600 font-medium"
								>
									support.curnance.com
								</a>
							</div>

							<div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
								<div className="flex items-center mb-3">
									<svg
										className="w-5 h-5 text-blue-500 mr-2"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth="2"
											d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
										></path>
									</svg>
									<h3 className="text-base md:text-lg font-medium text-gray-800">Phone Support</h3>
								</div>
								<p className="text-sm md:text-base text-gray-700 mb-2">
									Available Monday to Friday, 8:30 AM - 5:30 PM (SAST):
								</p>
								<a
									href="tel:+27114700724"
									className="text-sm md:text-base text-blue-600 font-medium"
								>
									+27 11 470 0724
								</a>
							</div>

							<div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
								<div className="flex items-center mb-3">
									<svg
										className="w-5 h-5 text-blue-500 mr-2"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth="2"
											d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
										></path>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth="2"
											d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
										></path>
									</svg>
									<h3 className="text-base md:text-lg font-medium text-gray-800">Postal Address</h3>
								</div>
								<p className="text-sm md:text-base text-gray-700">
									Ground Floor,
									<br />
									22 Magwa Crescent,
									<br />
									Waterfall City, Midrand,
									<br />
									Gauteng, 2066
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* Policy Updates Section */}
				<div className="bg-blue-50 border-l-4 border-blue-500 p-4 md:p-5 rounded-lg mb-12">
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
								d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
							></path>
						</svg>
						<div>
							<h3 className="text-base md:text-lg font-medium text-blue-800 mb-1">
								Policy Updates
							</h3>
							<p className="text-sm md:text-base text-blue-800">
								This Refund Policy may be updated periodically. The most current version will always
								be posted on our website with the effective date. We encourage clients to review
								this policy regularly to stay informed about our refund practices.
							</p>
						</div>
					</div>
				</div>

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
							Still have questions about our refund policy?
						</h3>
						<p className="text-sm md:text-base text-gray-700 mb-4">
							Our customer support team is here to help. Contact us for any clarification or
							assistance.
						</p>
						<a
							href="mailto:support@curnance.com"
							className="inline-flex items-center justify-center px-4 py-2 md:px-5 md:py-3 border border-transparent text-sm md:text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
						>
							Contact Support
						</a>
					</div>
				</div>
			</div>
			<Footer />
		</>
	);
}
