"use server";

import { z } from "zod";
import { actionHandler } from "@/actions/action-handler";
import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export const createTenant = await actionHandler({
  input: z.object({
    name: z.string(),
    phone: z.string(),
    email: z.string(),
    cpf: z.string(),
    cnpj: z.string(),
  }),
  handler: async (input) => {
    const tenantExists = await prisma.tenant.findFirst({
      where: {
        cpf: input.cpf,
      },
    });
    if (tenantExists) {
      throw new Error("CPF já cadastrado.");
    }
    const tenant = await prisma.tenant.create({
      data: {
        name: input.name,
        phone: input.phone || null,
        email: input.email || null,
        cpf: input.cpf || null,
        cnpj: input.cnpj || null,
      },
    });
    revalidatePath("/app/tenants")

    return {
      tenant,
    };
  },
});