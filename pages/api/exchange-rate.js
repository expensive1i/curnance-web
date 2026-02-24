// pages/api/exchange-rate.js
export default async function handler(req, res) {
	try {
		// Make a server-side request to the external API
		const response = await fetch('https://wallet.cur-res.com/api/cn_transaction/?format=cn_rates');

		// If the external API returns an error, forward that to the client
		if (!response.ok) {
			throw new Error('Failed to fetch data from external API');
		}

		// Get the JSON data from the external API
		const data = await response.json();

		// Send the external data back to the client
		res.status(200).json(data);
	} catch (error) {
		console.error('Error fetching exchange rate:', error);
		// Send an error response to the client
		res.status(500).json({ error: 'Error fetching data' });
	}
}
