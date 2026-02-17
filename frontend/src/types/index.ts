export type User = {
    id: string;
    email: string;
    name: string;
    contactNo?: string;
    profilePhoto?: string;
    role: 'USER' | 'TRAINER' | 'ADMIN' | 'BOUNCER' | 'GUNMAN';
};

export type Bouncer = {
    id: string;
    userId: string;
    name: string;
    contactNo: string;
    age: number;
    gender: 'Male' | 'Female' | 'Other';
    profilePhoto?: string;
    govtIdPhoto: string;
    hasGunLicense: boolean;
    gunLicensePhoto?: string;
    isGunman: boolean;
    registrationType: 'Individual' | 'Agency';
    agencyReferralCode?: string;
    rating: number;
    isAvailable: boolean;
};

export type Trainer = {
    id: string;
    userId: string;
    user: {
        id: string;
        name: string;
        email: string;
    };
    bio?: string;
    specialization: string;
    experience: number;
    pricePerSession: number;
    rating: number;
    isAvailable: boolean;
};

export type AuthStackParamList = {
    Login: undefined;
    Signup: undefined;
    BouncerRegistration: { name?: string; email?: string; photo?: string };
    VerificationPending: { userId: string };
};

export type RootStackParamList = {
    Auth: undefined;
    Main: undefined;
};

export type MainTabParamList = {
    HomeStack: undefined;
    Bookings: undefined;
    Profile: undefined;
};

export type HomeStackParamList = {
    TrainerList: undefined;
    TrainerDetail: { trainerId: string };
    BookingFlow: { trainerId: string; price: number };
};

export type BouncerTabParamList = {
    BouncerHome: undefined;
    Profile: undefined;
};
