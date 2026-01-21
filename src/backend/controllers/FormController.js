const FormRepository = require('../repositories/FormRepository');

class FormController {
    /**
     * Handles the POST /submitForm request
     */
    async submit(req, res) {
        try {
            const formData = req.body;

            if (!formData || !formData.email || !formData.name) {
                return res.status(400).json({ message: 'Missing required fields' });
            }

            // delegate saving logic to the Repository
            await FormRepository.save(formData);

            res.status(200).json({ message: 'Form data saved successfully' });
        } catch (error) {
            console.error('Controller Error:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
}

module.exports = new FormController();