import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/db';

export const signup = async (req: Request, res: Response) => {
    try {
        const { email, password, name, role } = req.body;

        // Check if user exists
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password (reduced rounds for better performance)
        const hashedPassword = await bcrypt.hash(password, 8);

        // Create user
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                role: role || 'USER', // Default to USER
            },
        });

        // Create TrainerProfile if role is TRAINER
        if (user.role === 'TRAINER') {
            const { specialization, pricePerSession } = req.body;
            await prisma.trainerProfile.create({
                data: {
                    userId: user.id,
                    specialization: specialization || 'General Fitness',
                    pricePerSession: pricePerSession ? parseFloat(pricePerSession) : 50.0,
                }
            });
        }

        // Generate Token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'default_secret',
            { expiresIn: '7d' }
        );

        res.status(201).json({ token, user: { id: user.id, email: user.email, name: user.name, role: user.role } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({
            where: { email },
            include: {
                bouncerProfile: {
                    select: {
                        id: true,
                        verificationStatus: true,
                        rejectionReason: true,
                        isAvailable: true
                    }
                }
            }
        });

        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'default_secret',
            { expiresIn: '7d' }
        );

        // Prepare user object for response
        const userResponse: any = {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
        };

        // Add bouncer profile data if it exists
        if (user.bouncerProfile) {
            userResponse.bouncerProfile = user.bouncerProfile;
        }

        res.json({ token, user: userResponse });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
// ... (existing exports)

export const registerBouncer = async (req: Request, res: Response) => {
    try {
        const {
            email,
            password,
            name,
            contactNo,
            age,
            gender,
            profilePhoto,
            govtIdPhoto,
            hasGunLicense,
            gunLicensePhoto,
            isGunman,
            registrationType,
            agencyReferralCode,
            role
        } = req.body;

        // Check if user exists
        let user = await prisma.user.findUnique({ where: { email } });
        let isNewUser = false;

        if (!user) {
            // Create new user
            isNewUser = true;
            // If password is not provided (e.g. Google Auth flow but registering directly?), generate a random one
            const passwordToHash = password || Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8);
            const hashedPassword = await bcrypt.hash(passwordToHash, 8);

            user = await prisma.user.create({
                data: {
                    email,
                    password: hashedPassword,
                    name,
                    role: role || 'BOUNCER',
                },
            });
        } else {
            // Update existing user role if needed, or keeping it as is?
            // Usually we might want to update the name or role if they are upgrading
            // For now, let's update the name if provided
            await prisma.user.update({
                where: { id: user.id },
                data: {
                    name: name || user.name,
                    role: role || user.role // Update role to BOUNCER/GUNMAN if passed
                }
            });
        }

        // Check if bouncer profile already exists
        const existingBouncer = await prisma.bouncer.findUnique({
            where: { userId: user.id }
        });

        let bouncer;
        if (existingBouncer) {
            // Update existing bouncer profile
            bouncer = await prisma.bouncer.update({
                where: { id: existingBouncer.id },
                data: {
                    name,
                    contactNo,
                    age,
                    gender,
                    profilePhoto,
                    govtIdPhoto,
                    hasGunLicense,
                    gunLicensePhoto,
                    isGunman,
                    registrationType,
                    agencyReferralCode,
                }
            });
        } else {
            // Create Bouncer Profile
            bouncer = await prisma.bouncer.create({
                data: {
                    userId: user.id,
                    name,
                    contactNo,
                    age,
                    gender,
                    profilePhoto,
                    govtIdPhoto,
                    hasGunLicense,
                    gunLicensePhoto,
                    isGunman,
                    registrationType,
                    agencyReferralCode,
                },
            });
        }

        // Generate Token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'default_secret',
            { expiresIn: '7d' }
        );

        res.status(201).json({
            token,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                bouncerProfile: bouncer
            }
        });

    } catch (error) {
        console.error('Bouncer Registration Error:', error);
        res.status(500).json({ error: 'Internal server error during registration' });
    }
};

export const googleAuth = async (req: Request, res: Response) => {
    try {
        const { email, name, googleId } = req.body;

        let user = await prisma.user.findUnique({
            where: { email },
            include: {
                bouncerProfile: {
                    select: {
                        id: true,
                        verificationStatus: true,
                        rejectionReason: true,
                        isAvailable: true
                    }
                }
            }
        });

        if (!user) {
            // Create new user with random password
            // We use a random password because they are logging in via Google
            const randomPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8);
            const hashedPassword = await bcrypt.hash(randomPassword, 8);

            user = await prisma.user.create({
                data: {
                    email,
                    password: hashedPassword,
                    name: name || 'Google User',
                    role: 'USER',
                },
                include: {
                    bouncerProfile: {
                        select: {
                            id: true,
                            verificationStatus: true,
                            rejectionReason: true,
                            isAvailable: true
                        }
                    }
                }
            });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'default_secret',
            { expiresIn: '7d' }
        );

        // Prepare user object for response
        const userResponse: any = {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role
        };

        // Add bouncer profile data if it exists
        if (user.bouncerProfile) {
            userResponse.bouncerProfile = user.bouncerProfile;
        }

        res.json({ token, user: userResponse });
    } catch (error) {
        console.error('Google Auth Error:', error);
        res.status(500).json({ error: 'Internal server error during Google Auth' });
    }
};
