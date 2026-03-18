import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function logActivity(userId: string, action: string, details?: string): Promise<void> {
  try {
    await prisma.activityLog.create({
      data: {
        userId,
        action,
        details,
      },
    });
  } catch (error) {
    console.error("Failed to log activity:", error);
  }
}
