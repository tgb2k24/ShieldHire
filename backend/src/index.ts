import app from './app';
// import { PrismaClient } from '@prisma/client';

import { connectDB } from './config/db';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();
    app.listen(Number(PORT), '0.0.0.0', () => {
        console.log(`Server is running on port ${PORT} and accessible on 0.0.0.0`);
    });
};

startServer();
