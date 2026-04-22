// @ts-check
const { Helper } = require("../Helper");
const { ApiError } = require("../../utils/error/ErrorManager");
const { runStep } = require("../report/decorators/ReportActions");
const { logError, logInfo, logWarn } = require("../logger/Logger");
const { WaitFor } = require("../../../config/waitFor");

const MethodType = {
    GET: "get",
    POST: "post",
    DELETE: "delete",
    PUT: "put",
    PATCH: "patch",
    HEAD: "head",
};

const BASE_URL = "https://restful-booker.herokuapp.com";

class ApiHelper extends Helper {
    /**
     * @param {import('@playwright/test').APIRequestContext} apiRequest 
     * @param {{ timeout?: number; retries?: number }} [config]
     */
    constructor(apiRequest, config) {
        super();
        this.apiRequest = apiRequest;
        this.timeout = config?.timeout || WaitFor.API_TIMEOUT || 30000;
        this.retries = config?.retries || WaitFor.API_RETRY_COUNT || 3;
    }

    /**
     * Simplified helper for making API requests
     * @param {Object} params
     * @param {string} params.method
     * @param {string} params.endPoint
     * @param {string | null} [params.body]
     * @param {string} [params.headers]
     * @param {string | number} params.statusCode
     */
    async makeApiRequest({
        method,
        endPoint,
        body = null,
        headers,
        statusCode,
    }) {
        return await runStep(`makeApiRequest ${method} ${endPoint}`, async () => {
            let response = null;

            const expectedStatusCodes = new Set(
                String(statusCode)
                    .split("|")
                    .map((code) => parseInt(code.trim()))
            );

            logInfo(
                `Making ${method} request to ${BASE_URL}${endPoint} with body: ${body} with headers: ${headers} and expecting status code(s): ${[...expectedStatusCodes].join("| ")}`
            );

            const options = {};

            if (body) {
                options.data = JSON.parse(body);
            }

            if (headers) {
                options.headers = {
                    Authorization: `Token ${headers}`,
                    "Content-Type": "application/json",
                };
            } else {
                options.headers = {
                    "Content-Type": "application/json",
                };
            }

            const executeRequest = async () => {
                switch (method.toLowerCase()) {
                    case MethodType.GET:
                        return await this.apiRequest.get(endPoint, options);
                    case MethodType.POST:
                        return await this.apiRequest.post(endPoint, options);
                    case MethodType.DELETE:
                        return await this.apiRequest.delete(endPoint, options);
                    case MethodType.PUT:
                        return await this.apiRequest.put(endPoint, options);
                    default:
                        throw new Error(`Unsupported operation type: ${method}`);
                }
            };

            for (let attempt = 1; attempt <= this.retries; attempt++) {
                try {
                    response = await executeRequest();
                } catch (error) {
                    const backOffSec = Math.pow(2, attempt - 1);
                    logWarn(
                        `Attempt ${attempt} failed for ${method} ${endPoint}: ${error}. Retrying in ${backOffSec} seconds...`
                    );
                    await this.delay(backOffSec);
                    continue;
                }

                if (response && expectedStatusCodes.has(response.status())) {
                    break;
                }
            }

            if (!response) {
                throw new ApiError(
                    `No response received for method ${method} on ${endPoint}`
                );
            }

            if (!response.ok()) {
                const text = await response.text();
                throw new ApiError(
                    `${method.toUpperCase()} ${endPoint} failed: ${response.status()} ${response.statusText()} | body: ${text}`
                );
            }
            const status = response.status();

            let bodyData = null;
            const contentType = response.headers()["content-type"] || "";

            try {
                if (contentType.includes("application/json")) {
                    bodyData = await response.json();
                } else if (contentType.includes("text/")) {
                    bodyData = await response.text();
                }
            } catch (err) {
                console.warn(
                    `Failed to parse response body for status ${status}: ${err}`
                );
            }

            return { status, body: bodyData };
        });
    }

    /**
     * @param {string} endPoint 
     * @param {any} options 
     */
    async invokeGetApi(endPoint, options) {
        return await runStep(`invokeGetApi ${endPoint}`, async () => {
            try {
                logInfo(`Making GET request to endPoint: ${BASE_URL}${endPoint}`);
                const response = await this.apiRequest.get(endPoint, options);
                return response;
            } catch (error) {
                console.log(error);
                throw new ApiError("Get request failed");
            }
        });
    }

    /**
     * @param {string} endPoint 
     * @param {any} options 
     */
    async invokeDeleteApi(endPoint, options) {
        return await runStep(`invokeDeleteApi ${endPoint}`, async () => {
            try {
                logInfo(`Making DELETE request to endPoint: ${BASE_URL}${endPoint}`);
                return await this.apiRequest.delete(endPoint, options);
            } catch (error) {
                throw new ApiError("Delete request failed");
            }
        });
    }

    /**
     * @param {string} endPoint 
     * @param {any} body 
     * @param {any} options 
     */
    async invokePostApi(endPoint, body, options) {
        return await runStep(`invokePostApi ${endPoint}`, async () => {
            try {
                logInfo(`Making POST request to endPoint: ${BASE_URL}${endPoint}`);
                const reqOptions = { ...options };
                if (body !== undefined && body !== null) {
                    reqOptions.data = body;
                }
                return await this.apiRequest.post(endPoint, reqOptions);
            } catch (error) {
                throw new ApiError("Post request failed");
            }
        });
    }

    /**
     * @param {string} endPoint 
     * @param {any} payload 
     * @param {any} options 
     */
    async invokePutApi(endPoint, payload, options) {
        return await runStep(`invokePutApi ${endPoint}`, async () => {
            try {
                logInfo(`Making PUT request to endPoint: ${BASE_URL}${endPoint}`);
                const reqOptions = { ...options };
                if (payload !== undefined && payload !== null) {
                    reqOptions.data = payload;
                }
                return await this.apiRequest.put(endPoint, reqOptions);
            } catch (error) {
                throw new ApiError("Put request failed");
            }
        });
    }

    /**
     * @param {import('@playwright/test').APIResponse} response 
     */
    getResponseHeader(response) {
        return response.headers();
    }

    validateSchema(response, schema) {}
}

module.exports = { ApiHelper };
