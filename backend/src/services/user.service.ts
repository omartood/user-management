import { PrismaClient } from "@prisma/client";
import type { AuthUser, PaginatedResult } from "../types";
import { notFound, forbidden } from "../errors";
import type { UpdateUserInput, PaginationInput } from "../validators/user.validator";

const prisma = new PrismaClient();

const userSelect = {
  id: true,
  email: true,
  name: true,
  role: true,
  createdAt: true,
  updatedAt: true,
};

export type UserDto = {
  id: string;
  email: string;
  name: string | null;
  role: string;
  createdAt: Date;
  updatedAt: Date;
};

export async function getMe(userId: string): Promise<UserDto | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: userSelect,
  });
  return user as UserDto | null;
}

export async function listUsers(
  currentUser: AuthUser,
  query: PaginationInput
): Promise<PaginatedResult<UserDto>> {
  const { page, limit } = query;
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    prisma.user.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      select: userSelect,
    }),
    prisma.user.count(),
  ]);
  return {
    data: data as UserDto[],
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

export async function getUserById(id: string, currentUser: AuthUser): Promise<UserDto> {
  const user = await prisma.user.findUnique({
    where: { id },
    select: userSelect,
  });
  if (!user) throw notFound("User not found");
  return user as UserDto;
}

export async function updateUser(
  id: string,
  input: UpdateUserInput,
  currentUser: AuthUser
): Promise<UserDto> {
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) throw notFound("User not found");
  if (currentUser.role !== "ADMIN" && currentUser.id !== id) {
    throw forbidden("You can only update your own profile");
  }
  if (input.role !== undefined && currentUser.role !== "ADMIN") {
    throw forbidden("Only admins can change roles");
  }
  const updated = await prisma.user.update({
    where: { id },
    data: {
      ...(input.name !== undefined && { name: input.name }),
      ...(input.role !== undefined && currentUser.role === "ADMIN" && { role: input.role }),
    },
    select: userSelect,
  });
  return updated as UserDto;
}

export async function deleteUser(id: string, currentUser: AuthUser): Promise<void> {
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) throw notFound("User not found");
  if (currentUser.role !== "ADMIN" && currentUser.id !== id) {
    throw forbidden("You can only delete your own account or be an admin");
  }
  await prisma.user.delete({ where: { id } });
}
