"use server";

import { z } from "zod";

interface Context {
    userId: string;
}

interface Props<T, R> {
    input?: z.ZodSchema<T>;
    handler: (input: T, ctx: Context) => Promise<R>;
}

export async function actionHandler<T, R>({ input, handler }: Props<T, R>) {
    const ctx = {
        userId: "123",
    };

    if (!ctx.userId) {
        throw new Error("Unauthorized");
    }

    if (!input) {
        return async () => {
            return handler({} as T, ctx);
        };
    }

    return async (rawInput?: z.infer<typeof input>) => {
        const parsedInput = input.parse(rawInput);
        return handler(parsedInput, ctx);
    };
}
