import { Router, Request, Response } from 'express';
import prisma from '../config/db'; // Use shared prisma instance

const router = Router();

// GET all pending verifications
router.get('/pending', async (req: Request, res: Response) => {
    try {
        const pendingBouncers = await prisma.bouncer.findMany({
            where: {
                verificationStatus: 'PENDING'
            },
            include: {
                user: {
                    select: {
                        email: true,
                        name: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json(pendingBouncers);
    } catch (error) {
        console.error('Error fetching pending verifications:', error);
        res.status(500).json({ error: 'Failed to fetch pending verifications' });
    }
});

// GET all verifications (including approved/rejected)
router.get('/', async (req: Request, res: Response) => {
    try {
        const { status } = req.query;

        const where: any = {};
        if (status && typeof status === 'string') {
            where.verificationStatus = status.toUpperCase();
        }

        const bouncers = await prisma.bouncer.findMany({
            where,
            include: {
                user: {
                    select: {
                        email: true,
                        name: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        res.json(bouncers);
    } catch (error) {
        console.error('Error fetching verifications:', error);
        res.status(500).json({ error: 'Failed to fetch verifications' });
    }
});

// GET single bouncer verification details
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const bouncer = await prisma.bouncer.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        email: true,
                        name: true,
                        createdAt: true
                    }
                }
            }
        });

        if (!bouncer) {
            return res.status(404).json({ error: 'Bouncer not found' });
        }

        res.json(bouncer);
    } catch (error) {
        console.error('Error fetching bouncer details:', error);
        res.status(500).json({ error: 'Failed to fetch bouncer details' });
    }
});

// PATCH - Approve a bouncer
router.patch('/:id/approve', async (req: Request, res: Response) => {
    console.log(`[VERIFICATION] Approve request received for ID: ${req.params.id}`);
    try {
        const { id } = req.params;
        const { adminId } = req.body; // Admin user ID
        let warningMessage = '';

        // Validate adminId if provided

        // Validate adminId if provided
        const verifiedBy = (adminId && /^[0-9a-fA-F]{24}$/.test(adminId)) ? adminId : null;

        const bouncer = await prisma.bouncer.update({
            where: { id },
            data: {
                verificationStatus: 'APPROVED',
                verifiedBy,
                verifiedAt: new Date(),
                rejectionReason: null,
                isAvailable: true // Make them available once approved
            },
            include: {
                user: {
                    select: {
                        email: true,
                        name: true
                    }
                }
            }
        });

        try {
            // 1. Update User Role
            await prisma.user.update({
                where: { id: bouncer.userId },
                data: {
                    role: bouncer.registrationType === 'Agency' ? 'BOUNCER' : (bouncer.isGunman ? 'GUNMAN' : 'BOUNCER')
                }
            });

            // 2. Ensure TrainerProfile exists for booking flow
            const existingTrainer = await prisma.trainerProfile.findUnique({
                where: { userId: bouncer.userId }
            });

            if (!existingTrainer) {
                await prisma.trainerProfile.create({
                    data: {
                        userId: bouncer.userId,
                        specialization: bouncer.isGunman ? 'Gunman' : 'Bouncer',
                        pricePerSession: bouncer.isGunman ? 3500 : 2000,
                        experience: bouncer.age && bouncer.age > 20 ? bouncer.age - 20 : 5,
                        rating: 5.0,
                        isAvailable: true,
                        bio: bouncer.isGunman
                            ? 'Verified Licensed Gunman available for high-security assignments.'
                            : 'Verified Professional Bouncer available for event security and crowd control.'
                    }
                });
            } else {
                // Ensure they are marked available if they were previously unavailable
                await prisma.trainerProfile.update({
                    where: { userId: bouncer.userId },
                    data: {
                        isAvailable: true,
                        // safe update of specialization if needed
                        specialization: bouncer.isGunman ? 'Gunman' : 'Bouncer'
                    }
                });
            }
        } catch (syncError) {
            console.error('Error syncing bouncer to trainer profile:', syncError);
            warningMessage = 'Failed to fully sync bouncer details (user role/trainer profile). Manual review may be required.';
            // Continue execution - do not fail the approval just because sync failed
        }

        res.json({
            message: 'Bouncer approved successfully',
            bouncer,
            warning: warningMessage
        });
    } catch (error) {
        console.error('Error approving bouncer:', error);
        res.status(500).json({ error: 'Failed to approve bouncer' });
    }
});

// PATCH - Reject a bouncer
router.patch('/:id/reject', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { adminId, reason } = req.body;

        if (!reason) {
            return res.status(400).json({ error: 'Rejection reason is required' });
        }

        const bouncer = await prisma.bouncer.update({
            where: { id },
            data: {
                verificationStatus: 'REJECTED',
                verifiedBy: (adminId && /^[0-9a-fA-F]{24}$/.test(adminId)) ? adminId : null,
                verifiedAt: new Date(),
                rejectionReason: reason,
                isAvailable: false // Make them unavailable when rejected
            },
            include: {
                user: {
                    select: {
                        email: true,
                        name: true
                    }
                }
            }
        });

        res.json({
            message: 'Bouncer rejected',
            bouncer
        });
    } catch (error) {
        console.error('Error rejecting bouncer:', error);
        res.status(500).json({ error: 'Failed to reject bouncer' });
    }
});

export default router;
