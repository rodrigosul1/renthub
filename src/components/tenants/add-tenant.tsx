"use client";

import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { IconUserPlus } from "@tabler/icons-react";
import { TenantForm, TenantFormValues } from "./tenant-form";
import { createTenant } from "@/actions/tenants/create-tenant";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface AddTenantProps {
  asChild?: boolean;
  children?: ReactNode;
  onTenantCreated?: (id: string) => void;
}

export function AddTenant({ asChild, children, onTenantCreated }: AddTenantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createTenant,
    onSuccess: ({ tenant }) => {
      toast.success("Inquilino cadastrado com sucesso!");
      setIsOpen(false);

      queryClient.invalidateQueries({ queryKey: ["tenants"] });

      if (onTenantCreated) {
        setTimeout(() => {
          onTenantCreated(tenant.id);
        }, 100);
      }
    },
    onError: () => {
      toast.error("Erro ao cadastrar inquilino.");
      console.log(Error);
    },
  });

  function onSubmit(data: TenantFormValues) {
    mutate({
      name: data.name,
      phone: data.phone || "",
      email: data.email || "",
      cpf: data.cpf || "",
      cnpj: data.cnpj || "",
    });
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild={asChild}>
        {children ?? (
          <Button variant="ghost" className="w-full justify-start">
            <IconUserPlus className="mr-2 size-4" />
            {isPending ? "Adicionando..." : "Adicionar Inquilino"}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center w-full">
            Adicionar Novo Inquilino
          </DialogTitle>
        </DialogHeader>
        <div className="p-6 max-w-4xl mx-auto w-full">
          <TenantForm onSubmit={onSubmit} isPending={isPending} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
