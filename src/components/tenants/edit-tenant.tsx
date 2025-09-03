"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TenantForm, TenantFormValues } from "./tenant-form";
import { updateTenant } from "@/actions/tenants/update-tenant";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Tenant } from "@prisma/client";

interface Props {
  tenant: Tenant;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditTenant({ tenant, open, onOpenChange }: Props) {
  const { mutate, isPending } = useMutation({
    mutationFn: (data: TenantFormValues) => {
      const tenantData = {
        id: tenant.id,
        name: data.name,
        phone: data.phone || "",
        email: data.email || "",
        cpf: data.cpf || "",
        cnpj: data.cnpj || "",
      };
      return updateTenant(tenantData);
    },
    onSuccess: () => {
      toast.success("Inquilino atualizado com sucesso!");
      onOpenChange(false);
    },
  });

  function onSubmit(data: TenantFormValues) {
    mutate(data);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center w-full">
            Editar Inquilino
          </DialogTitle>
        </DialogHeader>
        <div className="p-6 max-w-4xl mx-auto w-full">
          <TenantForm
            onSubmit={onSubmit}
            isPending={isPending}
            defaultValues={{
              name: tenant.name,
              phone: tenant.phone || "",
              email: tenant.email || "",
              cpf: tenant.cpf || "",
              cnpj: tenant.cnpj || "",
            }}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
