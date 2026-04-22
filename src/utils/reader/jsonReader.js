// @ts-check
const fs = require("fs");
const path = require("path");
const { logInfo } = require("../../helper/logger/Logger");

class JsonReader {
    /**
     * @param {string} filePath 
     */
    constructor(filePath) {
        // Resolve the path relative to the project root
        this.filePath = path.resolve(
            __dirname,
            "..",
            "..",
            "..",
            "tests",
            "resources",
            "uiMap",
            filePath
        );
        logInfo(`Reading JSON from: ${this.filePath}`);
        this.readJsonFile();
    }

    /**
     * Reads a JSON file from the given path and returns its content as an object.
     * @returns {any} Parsed JSON object or null if an error occurs.
     */
    readJsonFile() {
        try {
            if (!fs.existsSync(this.filePath)) {
                console.error(`File not found: ${this.filePath}`);
                return false;
            }

            const fileContent = fs.readFileSync(this.filePath, "utf-8");
            this.jsonData = JSON.parse(fileContent);
            logInfo(this.jsonData);
            return this.jsonData;
        } catch (error) {
            console.error("Error reading or parsing JSON file:", error);
            this.jsonData = null;
            return false;
        }
    }

    /**
     * Retrieves a value from a nested JSON object using a JSON path hierarchy.
     * @param {string} path - The dot-separated JSON path (e.g., "user.address.city").
     * @param {string} key - The specific key to retrieve from the parent object (e.g., "city").
     * @returns {string | undefined} The value at the specified key in the parent object or undefined if not found.
     */
    getJsonValue(path, key) {
        if (!this.jsonData) {
            logInfo("No Json Data loaded");
            return undefined;
        }

        // First navigate to the parent object using the path
        const parentObject = path.split(".").reduce((acc, part) => {
            if (acc && acc[part] !== undefined) {
                return acc[part];
            }
            return undefined;
        }, this.jsonData);

        // If we found the parent object, return the value for the specific key
        if (parentObject && parentObject[key] !== undefined) {
            return parentObject[key];
        }
        logInfo(`Path or key not found: ${path}.${key}`);

        return undefined;
    }
}

module.exports = { JsonReader };
