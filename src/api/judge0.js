import axios from 'axios';

const JUDGE0_API_URL = import.meta.env.VITE_JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com';
const RAPID_API_KEY = import.meta.env.VITE_RAPID_API_KEY;

// Language IDs for Judge0
export const LANGUAGE_IDS = {
    javascript: 63, // JavaScript (Node.js 12.14.0)
    python: 71, // Python (3.8.1)
    java: 62, // Java (OpenJDK 13.0.1)
    cpp: 54, // C++ (GCC 9.2.0)
    c: 50, // C (GCC 9.2.0)
};

export const executeCode = async (language, sourceCode) => {
    if (!RAPID_API_KEY && JUDGE0_API_URL.includes('rapidapi')) {
        throw new Error('Missing VITE_RAPID_API_KEY. Please add it to your .env file.');
    }

    const options = {
        method: 'POST',
        url: `${JUDGE0_API_URL}/submissions`,
        params: { base64_encoded: 'false', fields: '*' },
        headers: {
            'content-type': 'application/json',
            'Content-Type': 'application/json',
            'X-RapidAPI-Key': RAPID_API_KEY,
            'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
        },
        data: {
            language_id: LANGUAGE_IDS[language] || 63,
            source_code: sourceCode,
        }
    };

    try {
        // 1. Submit Code
        const response = await axios.request(options);
        const token = response.data.token;

        // 2. Poll for Result
        return await checkStatus(token);
    } catch (error) {
        console.error(error);
        throw error;
    }
};

const checkStatus = async (token) => {
    const options = {
        method: 'GET',
        url: `${JUDGE0_API_URL}/submissions/${token}`,
        params: { base64_encoded: 'false', fields: '*' },
        headers: {
            'X-RapidAPI-Key': RAPID_API_KEY,
            'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
        }
    };

    try {
        let result = await axios.request(options);
        let statusId = result.data.status.id;

        // Process is still executing or queued (1 or 2)
        while (statusId === 1 || statusId === 2) {
            await new Promise(resolve => setTimeout(resolve, 2000));
            result = await axios.request(options);
            statusId = result.data.status.id;
        }

        return result.data;
    } catch (error) {
        console.error("Polling error", error);
        throw error;
    }
};
