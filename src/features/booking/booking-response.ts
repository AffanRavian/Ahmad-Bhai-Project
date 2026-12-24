import { z } from "zod";

/** What the server answers. The form reads nothing else from it. */
export const bookingResponseSchema = z.discriminatedUnion("status", [
  z.object({ status: z.literal("sent") }),
  z.object({ status: z.literal("invalid"), errors: z.record(z.string(), z.string()) }),
  z.object({ status: z.literal("limited") }),
  z.object({ status: z.literal("failed") }),
]);

export type BookingResponse = z.output<typeof bookingResponseSchema>;
