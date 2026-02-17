import { Request, Response } from 'express';
import prisma from '../config/db';

export const createBooking = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id;
        const { trainerId, date } = req.body;

        const booking = await prisma.booking.create({
            data: {
                userId,
                trainerId,
                date: new Date(date), // Ensure date is parsed
                status: 'CONFIRMED', // Auto-confirm for demo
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
