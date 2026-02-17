# MongoDB Integration Guide

## ✅ Integration Complete (Code Side)

I have successfully updated the project to use MongoDB instead of SQLite. The following changes were made:

1.  **Backend Dependencies:** Added `mongoose` and updated `prisma` schema to use `mongodb` provider.
2.  **Database Schema:** 
    - Transformed `User`, `TrainerProfile`, `Booking`, `Review` models to use MongoDB `ObjectId`.
    - Added **`Bouncer`** model to store bouncer profiles.
3.  **Authentication:**
    - Added `registerBouncer` controller to handle `User` + `Bouncer` creation in a transaction.
    - Updated `authRoutes` to include `/bouncer/register` endpoint.
4.  **Frontend:**
    - Updated `BouncerRegistrationScreen` to include **Email** and **Password** fields for full account creation.
    - Configured Image Picker to return **Base64** strings for direct storage in MongoDB.
    - Updated URL validation and payload structure.

---

## ⚠️ Action Required: Restart Backend

A file lock prevented the automatic generation of the Prisma Client. You need to manually regenerate it to enable MongoDB connectivity.

### Step 1: Stop the Backend Server
If your backend server is running, stop it (Ctrl+C in the terminal).

### Step 2: Regenerate Prisma Client
Open a terminal in the **`backend`** directory and run:

```bash
cd backend
npm install
npx prisma generate
```

### Step 3: Push Schema to MongoDB
Sync the indexes to your MongoDB Atlas database:

```bash
npx prisma db push
```

### Step 4: Restart the Server
Now start the backend server again:

```bash
npm run dev
```

---

## 📝 New API Endpoints

- **POST** `/auth/bouncer/register`
  - Creates a new User account with role `BOUNCER` (or `GUNMAN`).
  - Creates a linked Bouncer profile.
  - Returns `token` and `user` object (including `bouncerProfile`).

## 🔐 Environment Variables

The `backend/.env` file has been updated with the provided MongoDB connection string:

```env
DATABASE_URL="mongodb+srv://tgb2k24_db_user:tgb2k24@sheild.pgdilm3.mongodb.net/homegym?retryWrites=true&w=majority"
```
