import { Request, Response } from 'express';
import prisma from '../config/db';

export const getTrainers = async (req: Request, res: Response) => {
    try {
        const { specialization, search } = req.query;

        const where: any = {};

        if (specialization) {
            where.specialization = {
                contains: specialization as string,
                // mode: 'insensitive', // SQLite might not support insensitive directly without setup, but Prisma maps it.
            };
        }

        if (search) {
            where.user = {
                name: {
                    contains: search as string,
                },
            };
        }

        const trainers = await prisma.trainerProfile.findMany({
            where,
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });

        res.json(trainers);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getTrainerById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const trainer = await prisma.trainerProfile.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                // Limit bookings to recent 10 for performance
                bookings: {
                    take: 10,
                    orderBy: { date: 'desc' },
                    include: {
                        review: {
                            select: {
                                rating: true,
                                comment: true,
                                createdAt: true,
                            }
                        }
                    }
                }
            },
        });

        if (!trainer) {
            return res.status(404).json({ error: 'Trainer not found' });
        }

        res.json(trainer);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
};
