'use client';

import React from 'react';

const Banner: React.FC<{ onRegisterClick?: () => void }> = ({ onRegisterClick }) => {
	return (
		<section className="relative w-full overflow-hidden bg-blue-900">
			<div className="relative min-h-[600px] lg:min-h-[700px] flex items-center pt-10 sm:pt-0">
				{/* Background Image */}
				<img
					loading="lazy"
					src="https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9"
					alt="NIN Registration background"
					className="absolute inset-0 w-full h-full object-cover opacity-20"
				/>

				{/* Content Container */}
				<div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
						{/* Left Content */}
						<div className="space-y-8">
							{/* Badge */}
							

							{/* Heading */}
							<div className="space-y-6">
								<h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
									National Identity Number Registration
								</h1>
								
								<p className="text-lg sm:text-xl text-zinc-100 leading-relaxed max-w-xl">
									Register for your NIN quickly and securely through our official portal.
								</p>
							</div>
<p className="text-yellow-400">For Nigerians living in South Africa</p>
							{/* CTA Section */}
							<div className="flex flex-col sm:flex-row sm:items-center gap-6">
								<button
									onClick={onRegisterClick}
									className="group bg-white text-blue-900 font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg hover:scale-105 transform"
								>
									<span className="flex items-center justify-center gap-2">
										Start Registration
										<svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
										</svg>
									</span>
								</button>
								
								{/* <div className="flex items-center gap-3 text-zinc-100">
									<div className="w-8 h-[1px] bg-zinc-300"></div>
									<span className="text-sm font-medium whitespace-nowrap">Quick, secure, and official</span>
								</div> */}
							</div>

							{/* Trust Indicators */}
							<div className="flex flex-wrap items-center gap-6 pt-4">
								<div className="flex items-center gap-2 text-zinc-200">
									<svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
									</svg>
									<span className="text-sm font-medium">Government Approved</span>
								</div>
								<div className="flex items-center gap-2 text-zinc-200">
									<svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
									</svg>
									<span className="text-sm font-medium">Secure Process</span>
								</div>
								<div className="flex items-center gap-2 text-zinc-200">
									<svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
									</svg>
									<span className="text-sm font-medium">24-48 Hour Processing</span>
								</div>
							</div>
						</div>

						{/* Right Image */}
						<div className="flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
							<div className="relative">
								{/* Glow Effect */}
								<div className="absolute -inset-8 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl blur-2xl"></div>
								
								{/* Main Image Container */}
								<div className="relative">
									<img
										src="/images/nin/nin-registration.jpg"
										alt="NIN Registration"
										className="w-full max-w-xl h-auto object-cover rounded-2xl shadow-2xl border border-white/20 backdrop-blur-sm"
									/>
									
									{/* Floating Elements */}
									<div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center">
										<svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
											<path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
										</svg>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Background Decorative Elements */}
				<div className="absolute top-20 right-20 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
				<div className="absolute bottom-20 left-20 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
			</div>
		</section>
	);
};

export default Banner;