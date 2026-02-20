export type User = {
    id: string;
    email: string;
    name: string;
    contactNo?: string;
    profilePhoto?: string;
    role: 'USER' | 'TRAINER' | 'ADMIN' | 'BOUNCER' | 'GUNMAN';
    bouncerProfile?: Bouncer; // Added bouncer profile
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
    verificationStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
    bio?: string;
    skills?: string[];
    experience?: number;
    gallery?: string[];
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
    profilePhoto?: string;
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
    BouncerSurvey: undefined;
};

export type MainTabParamList = {
    HomeStack: undefined;
    Bookings: undefined;
    Profile: undefined;
};

export type HomeStackParamList = {
    TrainerList: undefined;
    BouncerDetail: { bouncerId: string };
    BookingFlow: { trainerId: string; price: number };
};

export type BouncerTabParamList = {
    BouncerHome: undefined;
    Profile: undefined;
};
