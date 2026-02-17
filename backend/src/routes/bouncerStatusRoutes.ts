import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Get bouncer verification status by userId
router.get('/status/:userId', async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;

        const bouncer = await prisma.bouncer.findUnique({
            where: { userId },
            select: {
                id: true,
                verificationStatus: true,
                verifiedAt: true,
                rejectionReason: true,
                createdAt: true,
            }
        });

        if (!bouncer) {
            return res.status(404).json({ error: 'Bouncer profile not found' });
        }

        res.json(bouncer);
    } catch (error) {
        console.error('Error fetching bouncer status:', error);
        res.status(500).json({ error: 'Failed to fetch verification status' });
    }
});

export default router;
