import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

class ContactService {
    /**
     * Sends form data to the backend.
     */
    async submitForm(formData) {
        try {
            const response = await axios.post(`${API_BASE_URL}/submitForm`, formData);
            return response.data;
        } catch (error) {
            // Standardize error handling here
            throw new Error(error.response?.data?.message || 'Network Error: Could not connect to server.');
        }
    }
}

export default new ContactService();