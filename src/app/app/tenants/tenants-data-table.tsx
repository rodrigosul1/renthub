"use client";

import { Tenant } from "@prisma/client";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { MoreHorizontal } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { getCoreRowModel, useReactTable, ColumnDef } from "@tanstack/react-table";
import { formatPhoneNumber } from "@/lib/utils";
import { TenantForm, TenantFormValues } from "@/components/tenants/tenant-form";
import { AddTenant } from "@/components/tenants/add-tenant";
import { EditTenant } from "@/components/tenants/edit-tenant";
import { DeleteTenant } from "@/components/tenants/delete-tenant";

// import { CreateTenantModal } from "./create-tenant-modal";
// import { EditTenantModal } from "./edit-tenant-modal";
// import { DeleteTenant } from "./delete-tenant";

interface Props {
  tenants: Tenant[];
  onTenantsUpdated?: () => void;
}

export function TenantsDataTable({ tenants, onTenantsUpdated }: Props) {
  const [filter, setFilter] = useState("");
  const [editTenant, setEditTenant] = useState<Tenant | null>(null);
  const router = useRouter();

  const filteredTenants = useMemo(() => {
    return tenants.filter((tenant) =>
      tenant.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [tenants, filter]);

  const columns: ColumnDef<Tenant>[] = [
    {
      accessorKey: "name",
      header: "Nome",
    },
    {
      accessorKey: "phone",
      header: "Telefone",
      cell: ({ row }) => row.original.phone ? formatPhoneNumber(row.original.phone) : "-",
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => row.original.email || "-",
    },
    {
      header: "Ações",
      id: "actions",
      cell: ({ row }) => {
        const tenant = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Abrir menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Ações</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push(`/tenants/${tenant.id}`)}>
                Visualizar Tenant
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setEditTenant(tenant)}>
                Editar Inquilino
              </DropdownMenuItem>
              <DropdownMenuSeparator />
                <DeleteTenant id={tenant.id} />
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data: filteredTenants,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="px-10">
      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Pesquisar inquilinos por nome..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 border rounded w-full max-w-sm"
        />
        <AddTenant onTenantCreated={onTenantsUpdated}>
          <Button>Novo Inquilino</Button>
        </AddTenant>
      </div>
      <DataTable table={table} />
      {editTenant && (
        <EditTenant
            tenant={editTenant}
            open={!!editTenant}
            onOpenChange={(open) => {
            if (!open) setEditTenant(null);
            }}
        />
        )}
    </div>
  );
}
