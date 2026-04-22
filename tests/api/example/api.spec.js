// @ts-check
const { test } = require("../../fixtures/test-options");
const { BookingService } = require("../../pages/api/BookingService");

test.describe("Booking API (POM)", () => {

    test("Get all bookings", async ({ bookingService }) => {
        /** @type {BookingService} */
        const service = bookingService;
        await service.getAllBookings();
    });

    test("Create and verify a new booking", async ({ bookingService }) => {
        /** @type {BookingService} */
        const service = bookingService;

        const payload = {
            firstname: "Saad",
            lastname: "Razzaq",
            totalprice: 200,
            depositpaid: true,
            bookingdates: {
                checkin: "2026-05-01",
                checkout: "2026-05-10"
            },
            additionalneeds: "Dinner"
        };

        const booking = await service.createBooking(payload);
        await service.verifyBookingDetails(booking.bookingid, "Saad");
    });

});
