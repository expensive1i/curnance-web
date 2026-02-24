'use client';

import React, { useRef, useEffect, useState } from 'react';

const steps = [
	{
		title: "Fill in Your Personal Details",
		description: "Enter your full name (as in Nigerian passport or ID), date of birth, gender, Nigerian state of origin, and LGA."
	},
	{
		title: "Provide Identification & Contact Info",
		description: "Input a valid Nigerian ID number (if any), your South African phone number, and email address."
	},
	{
		title: "Enter Your Address",
		description: "Provide your residential address in South Africa."
	},
	{
		title: "Select Appointment Preferences",
		description: "Choose your preferred appointment date, time slot, and the nearest NIN registration center."
	},
	{
		title: "Verify Curnance Account & Wallet",
		description: "Enter your Curnance account email/username and confirm you have a wallet with at least ZAR 100."
	},
	{
		title: "Agree & Confirm Booking",
		description: "Agree to the terms and conditions, pay the ZAR 100 booking fee, and confirm your appointment."
	}
];

const Process: React.FC = () => {
	const rightColRef = useRef<HTMLDivElement>(null);
	const [imgHeight, setImgHeight] = useState<number | undefined>(undefined);

	useEffect(() => {
		if (rightColRef.current) {
			setImgHeight(rightColRef.current.offsetHeight);
		}
	}, []);

	return (
		<section className="py-5 mt-30 bg-white" aria-labelledby="nin-process-heading">
			<div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12">
				{/* Left: Title and supporting text */}
				<div className="flex-1 flex flex-col justify-center">
					<h2 id="nin-process-heading" className="text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
						NIN Appointment Booking Process
					</h2>
					<p className="text-base text-gray-900 mb-4 max-w-xl">
						Follow these steps to book your official National Identity Number (NIN) appointment in South Africa.
					</p>

					{/* Security Tip */}
					<div className="flex items-center gap-2 text-blue-700 bg-blue-50 rounded-lg px-4 py-2 text-sm">
						<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0-1.104.896-2 2-2s2 .896 2 2-.896 2-2 2-2-.896-2-2zm0 0V7m0 4v4m0 0h4m-4 0H8" /></svg>
						<span>Your personal information is secured using Microsoft Azure and is only used for official NIN registration with NIMC Nigeria.</span>
					</div>
				</div>
				{/* Right: Steps - vertical timeline style */}
				<div className="flex-1 flex flex-col justify-center" ref={rightColRef}>
					<ol className="relative flex flex-col gap-8 pl-6 border-l-2 border-blue-100" aria-label="NIN registration steps">
						{steps.map((step, idx) => (
							<li key={idx} className="flex items-start gap-4 group">
								<div className="flex flex-col items-center z-10">
									<div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-800 text-base font-bold mb-0.5 border-2 border-blue-200">
										{String(idx + 1).padStart(2, '0')}
									</div>
									{idx !== steps.length - 1 && (
										<span className="w-0.5 flex-1 bg-blue-100"></span>
									)}
								</div>
								<div className="flex-1 min-w-0">
									<div className="font-bold text-blue-800 text-lg mb-1 underline underline-offset-4 group-hover:underline">
										{step.title}
									</div>
									<div className="text-gray-500 text-base leading-relaxed">
										{step.description}
									</div>
								</div>
							</li>
						))}
					</ol>
					{/* Booking Fee Notice */}
					<div className="mt-10 mb-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg flex items-center gap-3">
						<span className="text-2xl">💳</span>
						<span className="text-yellow-900 font-semibold">A ZAR 100 booking fee is required to confirm your appointment. This will be debited from your Curnance wallet.</span>
					</div>
					{/* Call-to-Action Section */}
					
					
				</div>
			</div>
		</section>
	);
};

export default Process; 