import { Request, Response } from 'express';
import prisma from '../config/db';

export const updateProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id; // From auth middleware
        const { name, contactNo, profilePhoto, company, bouncerProfile } = req.body;

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                name,
                contactNo,
                profilePhoto,
            },
            include: {
                bouncerProfile: true
            }
        });

        // Update Bouncer Profile if data is provided and user has a bouncer profile
        let updatedBouncer = null;
        if (bouncerProfile && updatedUser.bouncerProfile) {
            updatedBouncer = await prisma.bouncer.update({
                where: { id: updatedUser.bouncerProfile.id },
                data: {
                    // Update allowed fields
                    name: name || updatedUser.bouncerProfile.name, // Sync name if changed
                    contactNo: contactNo || updatedUser.bouncerProfile.contactNo, // Sync contact
                    age: bouncerProfile.age ? parseInt(bouncerProfile.age) : undefined,
                    gender: bouncerProfile.gender,
                    // Agency/Registration fields might not be editable easily
                    registrationType: bouncerProfile.registrationType,
                    agencyReferralCode: bouncerProfile.agencyReferralCode,
                    // Photos
                    profilePhoto: profilePhoto || updatedUser.bouncerProfile.profilePhoto,

                    // Extended Profile
                    bio: bouncerProfile.bio,
                    skills: bouncerProfile.skills,
                    experience: bouncerProfile.experience !== undefined ? parseInt(bouncerProfile.experience) : undefined,
                    gallery: bouncerProfile.gallery,

                    // Gun License info usually requires re-verification, but allowing update for now
                    // hasGunLicense: bouncerProfile.hasGunLicense,
                    // gunLicensePhoto: bouncerProfile.gunLicensePhoto
                }
            });
        }

        // Return updated user without password
        const { password, ...userWithoutPassword } = updatedUser;

        // If bouncer was updated, attach it to response (prisma include already does this but updatedBouncer has latest)
        if (updatedBouncer) {
            (userWithoutPassword as any).bouncerProfile = updatedBouncer;
        }

        res.json({
            message: 'Profile updated successfully',
            user: userWithoutPassword
        });

    } catch (error) {
        console.error('Update Profile Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.id;

        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                bouncerProfile: true
            }
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const { password, ...userWithoutPassword } = user;
        res.json(userWithoutPassword);
    } catch (error) {
        console.error('Get Profile Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
