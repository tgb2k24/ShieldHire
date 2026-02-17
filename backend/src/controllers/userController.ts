import { Request, Response } from 'express';
import prisma from '../config/db';

export const updateProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id; // From auth middleware
        const { name, contactNo, profilePhoto, company } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                name,
                contactNo,
                profilePhoto,
                // company is not in User model, maybe add it later or ignore for now?
                // The frontend sends company but schema doesn't have it yet.
                // Let's add company to schema too or ignore it.
            },
        });

        // Also return the updated user without password
        const { password, ...userWithoutPassword } = updatedUser;

        res.json({
            message: 'Profile updated successfully',
            user: userWithoutPassword
        });

    } catch (error) {
        console.error('Update Profile Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
