import express from 'express';
import prisma from '../config/db';


const router = express.Router();

// Get all bouncers (only APPROVED for mobile app)
router.get('/', async (req, res) => {
    try {
        const bouncers = await prisma.bouncer.findMany({
            where: {
                verificationStatus: 'APPROVED' // Only show approved bouncers
            },
            include: {
                user: {
                    select: {
                        email: true,
                        name: true,
                        profilePhoto: true,
                    },
                },
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        res.json(bouncers);
    } catch (error) {
        console.error('Error fetching bouncers:', error);
        res.status(500).json({ error: 'Failed to fetch bouncers' });
    }
});

// Get single bouncer by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const bouncer = await prisma.bouncer.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        email: true,
                        name: true,
                        profilePhoto: true,
                    },
                },
            },
        });

        if (!bouncer) {
            return res.status(404).json({ error: 'Bouncer not found' });
        }

        res.json(bouncer);
    } catch (error) {
        console.error('Error fetching bouncer:', error);
        res.status(500).json({ error: 'Failed to fetch bouncer' });
    }
});

// Update bouncer
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const bouncer = await prisma.bouncer.update({
            where: { id },
            data: updateData,
            include: {
                user: {
                    select: {
                        email: true,
                        name: true,
                    },
                },
            },
        });

        res.json(bouncer);
    } catch (error) {
        console.error('Error updating bouncer:', error);
        res.status(500).json({ error: 'Failed to update bouncer' });
    }
});

// Delete bouncer
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.bouncer.delete({
            where: { id },
        });

        res.json({ message: 'Bouncer deleted successfully' });
    } catch (error) {
        console.error('Error deleting bouncer:', error);
        res.status(500).json({ error: 'Failed to delete bouncer' });
    }
});

export default router;
