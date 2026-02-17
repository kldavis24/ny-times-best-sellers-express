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

    async get(url, params = {}) {
        return this.client.get(url, {
            params: {
                ...params,
                'api-key': this.apiKey,
            },
        });
    }
}

module.exports = ExternalClient;
