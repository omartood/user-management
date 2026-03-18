import { PrismaClient } from "@prisma/client";
import { notFound } from "../errors";
import type { PaginationInput } from "../validators/user.validator";

const prisma = new PrismaClient();

export async function getUserActivities(userId: string, query: PaginationInput) {
  const { page, limit } = query;
  const skip = (page - 1) * limit;

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw notFound("User not found");

  const [data, total] = await Promise.all([
    prisma.activityLog.findMany({
      where: { userId },
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.activityLog.count({ where: { userId } }),
  ]);

  return {
    data,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}
