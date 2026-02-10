// NOTE: Using `infer as Infer` taken from AGPL-3.0 code in https://github.com/renovatebot/renovate/blob/be2c66d311c364b689cc86612f23ff0788442cbb/lib/util/http/http.ts#L5
import type { infer as Infer } from 'zod';

import { z } from "zod";

// NOTE: Zod usage example below taken from Claude Sonnet 4.5 (GitHub Copilot)

// Define a schema
export const productSchema = z.object({
  id: z.string(),
  price: z.number(),
});

// Use z.infer as a type parameter in a generic function
export function printItem<T>(item: T) {
  console.log(item);
}

// Use z.infer<typeof productSchema> as the type argument
export const product: Infer<typeof productSchema> = {
  id: "abc123",
  price: 19.99,
};

export const c = printItem<Infer<typeof productSchema>>(product);
