import { z } from "zod";
import { areas } from "@/content/areas";
import { bookingText, limits } from "@/content/booking-form";
import { services } from "@/content/services";
import { parseSaudiMobile } from "@/lib/phone";

// Without this Zod tries to compile code, which the Content Security Policy blocks and reports.
z.config({ jitless: true });

export const NOT_SURE = "not-sure";
export const OTHER_AREA = "other";

const { errors } = bookingText;

/** Line breaks would let someone add their own headers to an email, so one line stays one line. */
const toOneLine = (value: string) =>
  value
    .replace(/\s+/g, " ")
    .replace(/[\p{Cc}\p{Cs}]/gu, "")
    .trim();

const toParagraphs = (value: string) =>
  value
    .replace(/\r\n?/g, "\n")
    .replace(/[^\P{Cc}\n]|\p{Cs}/gu, " ")
    .trim();

const text = (clean: (value: string) => string, max: number, tooLong: string) =>
  z.string().transform(clean).pipe(z.string().max(max, tooLong));

const phone = z
  .string({ error: errors.phone })
  .max(limits.phone, errors.phone)
  .transform((value, context) => {
    const number = parseSaudiMobile(value);
    if (number) return number;
    context.addIssue({ code: "custom", message: errors.phone });
    return z.NEVER;
  });

/** The one definition of a valid request, used by the form and again by the server. */
const requestSchema = z
  .object({
    name: text(toOneLine, limits.name, errors.name.tooLong).pipe(
      z.string().min(1, errors.name.missing),
    ),
    phone,
    service: z.enum([...services.map(({ slug }) => slug), NOT_SURE], { error: errors.service }),
    area: z.enum([...areas.map(({ slug }) => slug), OTHER_AREA], { error: errors.area }),
    otherArea: text(toOneLine, limits.otherArea, errors.otherArea.tooLong),
    problem: text(toParagraphs, limits.problem, errors.problem.tooLong).pipe(
      z.string().min(1, errors.problem.missing),
    ),
    preferredTime: text(toOneLine, limits.preferredTime, errors.preferredTime),
  })
  .refine((request) => request.area !== OTHER_AREA || request.otherArea !== "", {
    path: ["otherArea"],
    message: errors.otherArea.missing,
    // Checked even when other answers are wrong, so every error shows at once.
    when: ({ value }) =>
      z.object({ area: z.string(), otherArea: z.string() }).safeParse(value).success,
  });

export type RepairRequest = z.output<typeof requestSchema>;
export type FieldName = keyof RepairRequest;
export type FieldErrors = Partial<Record<FieldName, string>>;

export type CheckedRequest =
  { isValid: true; request: RepairRequest } | { isValid: false; errors: FieldErrors };

export function checkRequest(values: unknown): CheckedRequest {
  const result = requestSchema.safeParse(values);
  if (result.success) return { isValid: true, request: result.data };

  const { fieldErrors } = z.flattenError(result.error);
  const firstErrors = Object.entries(fieldErrors).map(([name, messages]) => [name, messages[0]]);
  return { isValid: false, errors: Object.fromEntries(firstErrors) };
}
