"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

const deleteTenantSchema = z.object({
  id: z.string(),
});

export type DeleteTenantInput = z.infer<typeof deleteTenantSchema>;

export async function deleteTenant(input: DeleteTenantInput) {
  const validated = deleteTenantSchema.safeParse(input);
  if (!validated.success) {
    throw new Error("ID inválido");
  }

  const { id } = validated.data;

  await prisma.tenant.delete({
    where: { id },
  });

  await revalidatePath("/app/tenants");

  return { success: true };
}
