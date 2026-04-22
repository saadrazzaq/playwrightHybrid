// @ts-check
const { expect } = require("@playwright/test");

class BookingService {
    /**
     * @param {import('../../../src/helper/api/apiHelper').ApiHelper} apiHelper 
     */
    constructor(apiHelper) {
        this.api = apiHelper;
    }

    /**
     * Fetches all booking IDs
     */
    async getAllBookings() {
        const response = await this.api.invokeGetApi("/booking");
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        return body;
    }

    /**
     * Creates a new booking and verifies response
     * @param {Object} bookingData 
     */
    async createBooking(bookingData) {
        const response = await this.api.invokePostApi("/booking", bookingData);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.booking.firstname).toBe(bookingData.firstname);
        expect(body.bookingid).toBeDefined();
        return body;
    }

    /**
     * Verifies a booking exists by ID
     * @param {number} bookingId 
     */
    async verifyBookingDetails(bookingId, expectedFirstName) {
        const response = await this.api.invokeGetApi(`/booking/${bookingId}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body.firstname).toBe(expectedFirstName);
    }
}

module.exports = { BookingService };
