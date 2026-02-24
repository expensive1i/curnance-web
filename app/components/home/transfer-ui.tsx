'use client';
import { useState, useEffect } from 'react';

export default function TransferUI() {
	interface ExchangeRate {
		base: string;
		currencies: string; // Assuming this is a JSON string
	}
	const [exchangeRate, setExchangeRate] = useState<ExchangeRate[] | null>(null);

	const [sendAmount, setSendAmount] = useState(100);
	const [sendCurrency, setSendCurrency] = useState('USD');
	const [receiveCurrency, setReceiveCurrency] = useState('NGN');
	const getRate = () => {
		if (sendCurrency === receiveCurrency) return 1;
		if (!exchangeRate) return 1;
		const b = exchangeRate?.filter((e) => e.base === sendCurrency);
		return JSON.parse(b[0].currencies)[receiveCurrency];
	};

	useEffect(() => {
		const requestOptions = {
			method: 'GET',
			redirect: 'follow'
		};
		async function fetchExchangeRate() {
			try {
				const response = await fetch(
					'http://localhost:3000/api/exchange-rate',
					requestOptions as any
				);
				console.log(response);
				if (!response.ok) {
					throw new Error('Network response was not ok');
				}

				const data = await response.json();
				setExchangeRate(data.data);
			} catch (error) {
				console.error('Error fetching exchange rate:', error);
			}
		}
		fetchExchangeRate();
	}, [sendCurrency, receiveCurrency]);

	return (
		<div className="flex items-center justify-center p-4 sm:p-6 md:pt-24">
			<div className="flex flex-col md:flex-row max-w-6xl w-full">
				{/* Left Section - Marketing Content */}
				<div className="w-full md:w-1/2 md:mr-12 flex flex-col justify-center mb-8 md:mb-0 text-center md:text-left">
					<h1 className="text-3xl sm:text-4xl font-medium text-gray-800 mb-4 leading-tight">
						Effortless International <br className="hidden sm:block" />
						Transfers with <br className="hidden sm:block" />
						Curnance
					</h1>
					<p className="text-gray-600 mb-8 px-4 md:px-0">
						Experience seamless, fast, and secure international money transfers with Curnance
					</p>
				</div>

				{/* Right Section - Exchange Rate Calculator */}
				<div className="w-full md:w-1/2 bg-blue-900 text-white p-4 sm:p-8 rounded-lg shadow-lg">
					<div className="bg-blue-300/20 backdrop-blue-lg border border-blue-300/20 rounded-lg p-4 sm:p-6">
						{/* Send Amount Section */}
						<div className="mb-6 rounded-md border border-blue-300/30">
							<div className="flex flex-row justify-between">
								<div className="flex flex-col pl-4 py-3 flex-1">
									<label className="block text-sm mb-1">Send</label>
									<input
										type="text"
										value={sendAmount}
										onChange={(e) => setSendAmount(Number(e.target.value))}
										className="bg-transparent rounded-l-md text-gray-100 text-base sm:text-lg border-none outline-none shadow-none focus:ring-0 w-full"
									/>
								</div>
								<div className="relative">
									<select
										value={sendCurrency}
										onChange={(e) => setSendCurrency(e.target.value)}
										className="appearance-none bg-gray-100 p-3 sm:p-6 pr-8 rounded-r-md text-gray-800 text-base sm:text-lg cursor-pointer"
									>
										<option value="USD">USD</option>
										<option value="NGN">NGN</option>
										<option value="EUR">EUR</option>
										<option value="ZAR">ZAR</option>
										<option value="SZL">SZL</option>
									</select>
									<div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
										<svg
											className="fill-current h-4 w-4"
											xmlns="http://www.w3.org/2000/svg"
											viewBox="0 0 20 20"
										>
											<path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
										</svg>
									</div>
								</div>
							</div>
						</div>

						{/* Exchange Rate Display */}
						<div className="text-center my-4 text-base sm:text-lg font-medium">
							{exchangeRate
								? `1 ${sendCurrency} = ${getRate()?.toFixed(2)} ${receiveCurrency}`
								: 'Loading rate...'}
						</div>

						{/* Receive Amount Section */}
						<div className="mb-6 rounded-md border border-blue-300/30">
							<div className="flex flex-row justify-between">
								<div className="flex flex-col pl-4 py-3 flex-1">
									<label className="block text-sm mb-1">Receive</label>
									<input
										type="text"
										value={(sendAmount * getRate()).toFixed(2)}
										readOnly
										className="bg-transparent rounded-l-md text-gray-100 text-base sm:text-lg border-none outline-none shadow-none focus:ring-0 w-full"
									/>
								</div>
								<div className="relative">
									<select className="appearance-none bg-gray-100 p-3 sm:p-6 pr-8 rounded-r-md text-gray-800 text-base sm:text-lg cursor-pointer">
										<option value="NGN">NGN</option>
										<option value="USD">USD</option>
										<option value="EUR">EUR</option>
										<option value="ZAR">ZAR</option>
										<option value="SZL">SZL</option>
									</select>
									<div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
										<svg
											className="fill-current h-4 w-4"
											xmlns="http://www.w3.org/2000/svg"
											viewBox="0 0 20 20"
										>
											<path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
										</svg>
									</div>
								</div>
							</div>
						</div>

						{/* Payment Method Selection */}
						<div className="mb-6 rounded-md border border-blue-300/30 pl-4 py-3">
							<label className="block text-sm mb-2">How will they receive fund?</label>
							<div className="relative">
								<select
									value={receiveCurrency}
									onChange={(e) => setReceiveCurrency(e.target.value)}
									className="bg-transparent pl-0 pt-2 block appearance-none w-full text-gray-100 pr-8 rounded leading-tight cursor-pointer border-none outline-none shadow-none focus:ring-0"
								>
									<option>Curnance</option>
									<option>Bank Transfer</option>
									<option>Mobile Money</option>
									<option>Cash Pickup</option>
								</select>

								<div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-100">
									<svg
										className="fill-current h-4 w-4"
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 20 20"
									>
										<path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
									</svg>
								</div>
							</div>
						</div>

						{/* Transaction Details */}
						<div className="mt-6 text-gray-200 text-sm">
							<div className="flex justify-between py-2">
								<span>Transaction Fee</span>
								<span>0 Naira</span>
							</div>
							<div className="flex justify-between py-2">
								<span>Time</span>
								<span>Instant</span>
							</div>
						</div>

						{/* Disclaimer */}
						<div className="mt-4 text-xs sm:text-sm text-blue-200">
							The amount you will receive is an estimate. Exchange rates fluctuate and may vary
							depending on the destination country.
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
