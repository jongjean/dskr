/**
 * Web Fetch Implementation for Chat Transport
 */
export class WebTransport {
    constructor(apiUrl = 'api/chat') {
        this.apiUrl = apiUrl;
    }

    async send(payload) {
        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorText = await response.text();
                let errorMessage = `HTTP ${response.status}`;
                try {
                    const errorJson = JSON.parse(errorText);
                    if (errorJson.error && errorJson.error.message) {
                        errorMessage += `: ${errorJson.error.message}`;
                    } else if (errorJson.message) {
                        errorMessage += `: ${errorJson.message}`;
                    }
                } catch (e) {
                    errorMessage += `: ${errorText.substring(0, 100)}`;
                }
                throw new Error(errorMessage);
            }

            return await response.json();
        } catch (error) {
            throw error;
        }
    }
}
