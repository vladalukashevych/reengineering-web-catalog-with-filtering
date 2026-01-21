const fs = require('fs').promises;
const path = require('path');

class FormRepository {
    constructor() {
        this.filePath = path.join(__dirname, '../../../src/db/formData.json');
    }

    async save(formData) {
        try {
            let data = [];
            try {
                const content = await fs.readFile(this.filePath, 'utf-8');
                data = content.trim() ? JSON.parse(content) : [];
            } catch (readError) {
                data = [];
            }

            data.push(formData);

            await fs.writeFile(
                this.filePath,
                JSON.stringify(data, null, 2),
                'utf-8'
            );
            return true;
        } catch (error) {
            throw new Error(`Data Access Error: ${error.message}`);
        }
    }
}

module.exports = new FormRepository();