"use server";

import { actionHandler } from "../action-handler";
import { prisma } from "@/lib/db";

export const listTenants = await actionHandler({
    handler: async () => {
        const tenants = await prisma.tenant.findMany();

        return {
            tenants,
        };
    },
});
