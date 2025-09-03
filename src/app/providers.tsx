"use client";

import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster, toast } from "sonner";
import { ThemeProvider as NextThemesProvider } from "next-themes";

const queryClient = new QueryClient({
    defaultOptions: {
        mutations: {
            onError: (e) => {
                toast.error(e.message);
            },
        },
    },
});

interface Props {
    children: React.ReactNode;
}

export function ThemeProvider({
    children,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
    return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}

export function Providers({ children }: Props) {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                {children}
                <Toaster richColors />
            </ThemeProvider>
        </QueryClientProvider>
    );
}
