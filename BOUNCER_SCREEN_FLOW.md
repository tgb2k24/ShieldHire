# Bouncer Feature - Screen Flow

## Screen 1: Login Screen - Client Mode (Default)
```
┌─────────────────────────────────────┐
│                                     │
│         🛡️  SECUREGUARD             │
│     Premium Security Staffing       │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Client  │  Bouncer         │   │ ← Toggle
│  └─────────────────────────────┘   │
│                                     │
│        Client Login                 │
│                                     │
│  📧  Email Address                  │
│  🔒  Password                       │
│                                     │
│  ┌─────────────────────────────┐   │
│  │         LOGIN               │   │
│  └─────────────────────────────┘   │
│                                     │
│      Skip / Guest Access            │
│                                     │
│  Don't have an account? Sign up     │
│                                     │
└─────────────────────────────────────┘
```

## Screen 2: Login Screen - Bouncer Mode (After Toggle)
```
┌─────────────────────────────────────┐
│                                     │
│         🛡️  SECUREGUARD             │
│     Premium Security Staffing       │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Client  │  Bouncer         │   │ ← Toggle
│  └─────────────────────────────┘   │
│                                     │
│    Bouncer / Gunman Login           │
│    Join our elite security team     │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🛡️ Professional Security    │   │
│  │ Services                     │   │
│  │ Register as a bouncer or     │   │
│  │ gunman and get hired for     │   │
│  │ premium security assignments │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🔵 Continue with Google     │   │
│  └─────────────────────────────┘   │
│                                     │
│  Why Join Us?                       │
│  💰 Competitive Pay                 │
│  📅 Flexible Schedule               │
│  🛡️ Premium Clients                 │
│  📜 Professional Growth             │
│                                     │
│  Looking to hire? Switch to Client  │
│                                     │
└─────────────────────────────────────┘
```

## Screen 3: Bouncer Registration Form
```
┌─────────────────────────────────────┐
│  ← Bouncer Registration             │
│                                     │
│         ┌─────────┐                 │
│         │  📷     │  ← Profile      │
│         │ Photo   │    Photo        │
│         └─────────┘    (Optional)   │
│                                     │
│  Full Name *                        │
│  👤 Enter your full name            │
│                                     │
│  Contact Number *                   │
│  📱 Enter your contact number       │
│                                     │
│  Age *                              │
│  📅 Enter your age                  │
│                                     │
│  Gender *                           │
│  ┌─────┐ ┌──────┐ ┌──────┐         │
│  │Male │ │Female│ │Other │         │
│  └─────┘ └──────┘ └──────┘         │
│                                     │
│  Government Photo ID *              │
│  ┌─────────────────────────────┐   │
│  │      📤 Upload              │   │
│  │   Government ID             │   │
│  │ Aadhar, PAN, Driving        │   │
│  │ License, etc.               │   │
│  └─────────────────────────────┘   │
│                                     │
│  🔫 Do you have a Gun License?     │
│  ┌─────┐ ┌─────┐                   │
│  │ No  │ │ Yes │                   │
│  └─────┘ └─────┘                   │
│                                     │
│  [If Yes selected:]                 │
│  Gun License Photo *                │
│  ┌─────────────────────────────┐   │
│  │      📤 Upload              │   │
│  │    Gun License              │   │
│  │ Clear photo of your gun     │   │
│  │ license                     │   │
│  └─────────────────────────────┘   │
│                                     │
│  ℹ️ You will be registered as a    │
│     GUNMAN                          │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ COMPLETE REGISTRATION  →    │   │
│  └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
```

## User Journey

```
Login Screen (Client Mode)
         ↓
   [Click Bouncer Toggle]
         ↓
Login Screen (Bouncer Mode)
         ↓
 [Click Continue with Google]
         ↓
  Google Authentication
         ↓
Bouncer Registration Form
         ↓
   [Fill Details]
         ↓
  [Upload Documents]
         ↓
[Select Gun License Status]
         ↓
    [Submit Form]
         ↓
  ┌──────────────────┐
  │ Role Assigned:   │
  │ - BOUNCER (No)   │
  │ - GUNMAN (Yes)   │
  └──────────────────┘
         ↓
  Back to Login Screen
```

## Key Features

### Toggle Button
- Switches between Client and Bouncer modes
- Visual feedback with gold highlight
- Icons for clarity

### Bouncer Mode Benefits
- Professional info box
- Google authentication
- Clear benefits list
- Easy mode switching

### Registration Form
- Step-by-step validation
- Image upload with preview
- Conditional gun license section
- Smart role assignment
- Premium UI design

### Role Assignment Logic
```
if (hasGunLicense === true) {
    role = "GUNMAN"
} else {
    role = "BOUNCER"
}
```
