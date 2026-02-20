import { Request, Response } from 'express';
import prisma from '../config/db';

export const createBooking = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id;
        const { trainerId, date, location } = req.body;

        const booking = await prisma.booking.create({
            data: {
                userId,
                trainerId,
                date: new Date(date), // Ensure date is parsed
                location,
                status: 'PENDING', // Require acceptance
            },
        });

        res.status(201).json(booking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getUserBookings = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id;

        const bookings = await prisma.booking.findMany({
            where: { userId },
            include: {
                trainer: {
                    include: {
                        user: {
                            select: { name: true }
                        }
                    }
                },
            },
            orderBy: { date: 'asc' },
        });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getPendingBookings = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id;

        // Find the trainer profile associated with the user
        const trainer = await prisma.trainerProfile.findUnique({
            where: { userId }
        });

        if (!trainer) {
            return res.status(404).json({ error: 'Trainer profile not found' });
        }

        const bookings = await prisma.booking.findMany({
            where: {
                trainerId: trainer.id,
                status: 'PENDING'
            },
            include: {
                user: {
                    select: {
                        name: true,
                        contactNo: true,
                        email: true,
                        profilePhoto: true
                    }
                }
            },
            orderBy: { date: 'asc' },
        });

        res.json(bookings);
    } catch (error) {
        console.error('Error fetching pending bookings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateBookingStatus = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // CONFIRMED or REJECTED

        if (!['CONFIRMED', 'REJECTED'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const booking = await prisma.booking.update({
            where: { id },
            data: { status }
        });

        res.json(booking);
    } catch (error) {
        console.error('Error updating booking status:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
