import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface SectionCardProps {
    title: string;
    value: string | number;
    description?: string;
    trend?: {
        value: number;
        isPositive: boolean;
    };
    footer?: {
        primary: string;
        secondary?: string;
    };
}

export function SectionCard({ title, value, trend, footer }: SectionCardProps) {
    return (
        <Card className="@container/card">
            <CardHeader>
                <CardDescription>{title}</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                    {value}
                </CardTitle>
                {trend && (
                    <CardAction>
                        <Badge variant="outline">
                            {trend.isPositive ? (
                                <IconTrendingUp />
                            ) : (
                                <IconTrendingDown />
                            )}
                            {trend.isPositive ? "+" : "-"}
                            {Math.abs(trend.value)}%
                        </Badge>
                    </CardAction>
                )}
            </CardHeader>
            {footer && (
                <CardFooter className="flex-col items-start gap-1.5 text-sm">
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        {footer.primary}
                    </div>
                    {footer.secondary && (
                        <div className="text-muted-foreground">
                            {footer.secondary}
                        </div>
                    )}
                </CardFooter>
            )}
        </Card>
    );
}
