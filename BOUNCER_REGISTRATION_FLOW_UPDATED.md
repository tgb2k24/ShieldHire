# Bouncer Registration - Updated Flow with Agency Support

## Registration Form (Updated)
```
┌─────────────────────────────────────┐
│  ← Bouncer Registration             │
│                                     │
│         ┌─────────┐                 │
│         │  📷     │  ← Profile      │
│         │ Photo   │    Photo        │
│         └─────────┘    (Optional)   │
│                                     │
│  🏢 Registration Type               │
│  ┌─────────────┐ ┌─────────────┐   │
│  │ Individual  │ │   Agency    │   │
│  └─────────────┘ └─────────────┘   │
│                                     │
│  [If Agency selected:]              │
│  Agency Referral Code *             │
│  🎫 Enter agency referral code      │
│                                     │
│  ℹ️ Enter the referral code         │
│     provided by your security       │
│     agency                          │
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

## Registration Type Logic

### Individual Registration
```
User selects: Individual
         ↓
No referral code needed
         ↓
Continue with personal details
         ↓
Submit registration
         ↓
Account created as:
- BOUNCER (no gun license)
- GUNMAN (has gun license)
- Type: Individual
```

### Agency Registration
```
User selects: Agency
         ↓
Agency Referral Code field appears
         ↓
User enters referral code
         ↓
Continue with personal details
         ↓
Submit registration
         ↓
Account created as:
- BOUNCER (no gun license)
- GUNMAN (has gun license)
- Type: Agency
- Linked to agency via referral code
```

## Complete Registration Flow

```
Login Screen
     ↓
[Click Bouncer Toggle]
     ↓
Bouncer Login Mode
     ↓
[Click Continue with Google]
     ↓
Google Authentication
     ↓
Bouncer Registration Form
     ↓
┌─────────────────────────┐
│ Select Registration     │
│ Type:                   │
│ • Individual            │
│ • Agency                │
└─────────────────────────┘
     ↓
┌─────────────────────────┐
│ If Agency:              │
│ Enter Referral Code     │
└─────────────────────────┘
     ↓
Fill Personal Details
     ↓
Upload Documents
     ↓
Select Gun License Status
     ↓
Submit Form
     ↓
┌─────────────────────────┐
│ Account Created:        │
│                         │
│ Role:                   │
│ • BOUNCER or GUNMAN     │
│                         │
│ Type:                   │
│ • Individual            │
│ • Agency (with code)    │
└─────────────────────────┘
     ↓
Back to Login Screen
```

## Validation Rules

### Individual Registration
- ✅ Name (required)
- ✅ Contact (10+ digits)
- ✅ Age (18-65)
- ✅ Gender (required)
- ✅ Government ID (required)
- ✅ Gun License (if selected)

### Agency Registration
- ✅ All Individual requirements
- ✅ **Agency Referral Code** (required, max 20 chars)

## Success Messages

### Individual Bouncer
```
"Registration successful! 
You are registered as a BOUNCER as Individual."
```

### Individual Gunman
```
"Registration successful! 
You are registered as a GUNMAN as Individual."
```

### Agency Bouncer
```
"Registration successful! 
You are registered as a BOUNCER with Agency (Code: ABC123)."
```

### Agency Gunman
```
"Registration successful! 
You are registered as a GUNMAN with Agency (Code: ABC123)."
```

## Benefits of Agency Registration

For Bouncers:
- 🏢 Official agency backing
- 📋 Verified credentials
- 💼 More job opportunities
- 🤝 Agency support

For Agencies:
- 👥 Track affiliated bouncers
- 📊 Manage workforce
- 🎯 Assign jobs efficiently
- 💰 Commission tracking
