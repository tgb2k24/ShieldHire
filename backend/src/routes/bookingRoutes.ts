import express from 'express';
import { createBooking, getUserBookings, getPendingBookings, updateBookingStatus } from '../controllers/bookingController';
import { authenticate } from '../middleware/authMiddleware';

const router = express.Router();

router.use(authenticate);

router.post('/', createBooking);
router.get('/', getUserBookings);
router.get('/pending', getPendingBookings);
router.patch('/:id/status', updateBookingStatus);

export default router;
