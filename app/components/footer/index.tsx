import React from 'react';
import Link from 'next/link';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
	faLinkedinIn,
	faFacebookF,
	faXTwitter,
	faInstagram
} from '@fortawesome/free-brands-svg-icons';

const Footer: React.FC = () => {
	return (
		<footer className="bg-gradient-to-b from-white to-gray-50 py-14 border-t">
			<div className="container mx-auto max-md:px-8 max-w-[1181px]">
				<div className="flex flex-wrap justify-between items-start gap-8">
					{/* Logo & Social Media */}
					<div className="flex flex-col items-start space-y-4">
						<img src="/images/logo.png" className="object-cover" />
						<div className="flex space-x-4 pl-2">
							<Link
								href="https://www.facebook.com/profile.php?id=100092024035812"
								className="text-black hover:text-blue-600 transition"
								aria-label="Facebook"
								target="_blank"
							>
								<FontAwesomeIcon icon={faFacebookF} />
							</Link>
							<Link
								href="https://x.com/curnance"
								className="text-black hover:text-blue-600 transition"
								aria-label="Twitter"
								target="_blank"
							>
								<FontAwesomeIcon icon={faXTwitter} />
							</Link>
							<Link
								href="https://www.linkedin.com/company/curnance/"
								className="text-black hover:text-blue-600 transition"
								aria-label="LinkedIn"
								target="_blank"
							>
								<FontAwesomeIcon icon={faLinkedinIn} />
							</Link>
							<Link
								href="https://www.instagram.com/curnanceglobal/"
								className="text-black hover:text-blue-600 transition"
								aria-label="Instagram"
								target="_blank"
							>
								<FontAwesomeIcon icon={faInstagram} />
							</Link>
						</div>
					</div>

					{/* Footer Links */}
					<div className="flex flex-wrap gap-8 md:gap-16">
						{/* Services */}
						<div>
							<h3 className="text-lg font-medium text-gray-800 mb-4">Services</h3>
							<ul className="space-y-2">
								<li>
									<a
										href="/page/money-transfer"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										Seamless Money Transfer
									</a>
								</li>
								<li>
									<a
										href="/page/debit-card"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										Debit Card
									</a>
								</li>
								<li>
									<a
										href="/page/fund-life"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										Fundlyf
									</a>
								</li>
								<li>
									<Link
										href="/page/credits"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										Credit Supply
									</Link>
								</li>

								<li>
									<Link
										href="/page/nin-registration"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										NIN Registration
									</Link>
								</li>
							</ul>
						</div>

						{/* Resources */}
						<div>
							<h3 className="text-lg font-medium text-gray-800 mb-4">Resources</h3>
							<ul className="space-y-2">
								<li>
									<a href="#" className="text-gray-600 text-sm hover:text-blue-600 transition">
										Blog
									</a>
								</li>
								<li>
									<a
										href="/page/faq"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										FAQ
									</a>
								</li>
								<li>
									<Link
										href="/page/contact"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										Contacts
									</Link>
								</li>
							</ul>
						</div>
						{/* Legal */}
						<div>
							<h3 className="text-lg font-medium text-gray-800 mb-4">Legal</h3>
							<ul className="space-y-2">
								<li>
									<Link
										href="/page/privacy-policy"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										Privacy
									</Link>
								</li>
								<li>
									<Link
										href="/page/about-us"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										About Us
									</Link>
								</li>
								<li>
									<Link
										href="/page/refund-policy"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										Refund Policy
									</Link>
								</li>
								<li>
									<Link
										href="/page/terms-of-service"
										className="text-gray-600 text-sm hover:text-blue-600 transition"
									>
										Terms & Condition
									</Link>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
