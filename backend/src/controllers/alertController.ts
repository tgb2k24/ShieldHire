import { Request, Response } from 'express';
import prisma from '../config/db';
import { getIO } from '../socket';

export const createAlert = async (req: Request, res: Response) => {
    try {
        const userId = req.user.id;
        const { latitude, longitude, location } = req.body;

        const alert = await prisma.emergencyAlert.create({
            data: {
                userId,
                latitude,
                longitude,
                location,
                status: 'OPEN'
            },
            include: {
                user: {
                    select: { name: true, email: true, contactNo: true }
                }
            }
        });

        try {
            getIO().emit('new-alert', alert);
        } catch (socketError) {
            console.error('Socket emission failed:', socketError);
        }

        res.status(201).json(alert);
    } catch (error) {
        console.error('Error creating SOS alert:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getAlerts = async (req: Request, res: Response) => {
    let retries = 3;
    while (retries > 0) {
        try {
            const alerts = await prisma.emergencyAlert.findMany({
                where: { status: 'OPEN' },
                include: {
                    user: {
                        select: { name: true, email: true, contactNo: true }
                    }
                },
                orderBy: { createdAt: 'desc' },
                take: 50
            });
            res.json(alerts);
            return;
        } catch (error: any) {
            console.error(`Error fetching alerts (Attempts left: ${retries - 1}):`, error.message);
            retries -= 1;
            if (retries === 0) {
                res.status(500).json({ error: 'Internal server error', details: error.message });
            } else {
                await delay(1000); // Wait 1 second before retrying
            }
        }
    }
};

export const acknowledgeAlert = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const alert = await prisma.emergencyAlert.update({
            where: { id },
            data: { status: 'ACKNOWLEDGED' }
        });
        res.json(alert);
    } catch (error) {
        console.error('Error acknowledging alert:', error);
        res.status(500).json({ error: 'Failed to acknowledge alert' });
    }
};
