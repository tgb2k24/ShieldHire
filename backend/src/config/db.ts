import { PrismaClient } from '@prisma/client';

// Optimize Prisma Client for better performance
const globalForPrisma = global as unknown as { prisma: PrismaClient };

const prisma =
    globalForPrisma.prisma ||
    new PrismaClient({
        log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
        datasources: {
            db: {
                url: process.env.DATABASE_URL
            },
        },
    });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Enable connection pooling and set timeouts
const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.error('Failed to connect to database:', err);
        process.exit(1);
    }
};

// Graceful shutdown
process.on('beforeExit', async () => {
    await prisma.$disconnect();
});

export { connectDB };
export default prisma;
