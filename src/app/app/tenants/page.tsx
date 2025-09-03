import { listTenants } from "@/actions/tenants/list-tenants";
import { TenantsDataTable } from "./tenants-data-table";
import { SectionCard } from "@/components/section-card";

export default async function TenantsPage() {
    const { tenants } = await listTenants();

    return (
        <div className="container mx-auto py-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4 lg:px-6 mb-8">
                <SectionCard
                    title="Inquilinos Totais"
                    value={tenants.length}
                    trend={{ value: 0, isPositive: true }}
                    footer={{
                        primary: "Total de inquilinos cadastrados",
                        secondary: "Atualizado em tempo real",
                    }}
                />
                
            </div>
            <TenantsDataTable tenants={tenants} />
        </div>
    );
}
