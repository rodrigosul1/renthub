"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

const updateTenantSchema = z.object({
  id: z.string(),
  name: z.string(),
  phone: z.string(),
  email: z.string(),
  cpf: z.string(),
  cnpj: z.string(),
});

export type updateTenantInput = z.infer<typeof updateTenantSchema>;

export async function updateTenant(input: updateTenantInput) {
  const validated = updateTenantSchema.safeParse(input);
  if (!validated.success) {
    throw new Error("Dados inválidos");
  }

  const { id, ...data } = validated.data;

  const existing = await prisma.tenant.findFirst({
    where: {
      AND: [
        { id: { not: id } },
        {
          OR: [
            { cpf: data.cpf },
            { email: data.email },
          ],
        },
      ],
    },
  });

  if (existing) {
    throw new Error("CPF ou Email já estão em uso por outro inquilino.");
  }

  const tenant = await prisma.tenant.update({
    where: { id },
    data: {
      name: input.name,
      phone: input.phone || null,
      email: input.email || null,
      cpf: input.cpf || null,
      cnpj: input.cnpj || null,
    },
  });

  await revalidatePath("/app/tenants");

  return { tenant };
}
