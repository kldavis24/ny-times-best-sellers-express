const axios = require('axios');

class ExternalClient {
    constructor({ baseURL, apiKey, timeout = 5000 }) {
        if (!baseURL) {
            throw new Error('Base URL is required');
        }

        if (!apiKey) {
            throw new Error('API key is required');
        }

        this.apiKey = apiKey;

        this.client = axios.create({
            baseURL,
            timeout,
        });

        this._setupInterceptors();
    }

    _setupInterceptors() {
        this.client.interceptors.response.use(
            response => response.data,
            error => {
                const normalizedError = {
                    message: error.response?.errors || [],
                    status: error.response?.status || 'error',
                    data: error.response?.data || null,
                };

                return Promise.reject(normalizedError);
            }
        );
    }

    _validateResponse(response) {
        if (!response) {
            throw new Error('No response received');
        }

        if (response.status < 200 || response.status >= 300) {
            throw new Error(`Unexpected status code: ${response.status}`);
        }

        if (!response.results) {
            throw new Error('Response missing results payload');
        }
    }

    async get(url, params = {}) {
        const response = await this.client.get(url, {
            params: {
                ...params,
                'api-key': this.apiKey,
            },
        });

        this._validateResponse(response);

        return response;
    }
}

module.exports = ExternalClient;
