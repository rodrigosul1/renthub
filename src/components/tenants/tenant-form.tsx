"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { InputMask } from "@/components/ui/input-mask";
import { Loader2 } from "lucide-react";

interface Props {
  onSubmit: (values: TenantFormValues) => void;
  defaultValues?: TenantFormValues;
  isPending?: boolean;
}

const tenantFormSchema = z.object({
  name: z.string().min(2).max(50),
  phone: z.string().transform((value) => value.match(/\d+/g)?.join("") ?? "").optional(),
  email: z.email().optional(),
  cpf: z.string().transform((value) => value.match(/\d+/g)?.join("") ?? ""),
  cnpj: z.string().transform((value) => value.match(/\d+/g)?.join("") ?? "").optional(),
});

export type TenantFormValues = z.infer<typeof tenantFormSchema>;

export function TenantForm({ onSubmit, defaultValues, isPending }: Props) {
  const form = useForm<TenantFormValues>({
    resolver: zodResolver(tenantFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      cpf: "",
      cnpj: "",
      ...defaultValues,
    },
  });

  return (
    <Form {...form}>
      <div className="max-h-[70vh] overflow-y-auto p-4">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome</FormLabel>
                <FormControl>
                  <Input placeholder="Nome" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefone</FormLabel>
                <FormControl>
                  <InputMask
                    maskType="phone"
                    placeholder="Telefone" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="cpf"
            render={({ field }) => (
              <FormItem>
                <FormLabel>CPF</FormLabel>
                <FormControl>
                  <InputMask
                    maskType="cpf"
                    placeholder="CPF" 
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button disabled={isPending} type="submit" className="w-full">
            {isPending && <Loader2 className="animate-spin w-4 h-4 mr-2" />}
            Salvar
          </Button>
        </form>
      </div>
    </Form>
  );
}
