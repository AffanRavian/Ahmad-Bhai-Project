"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type SubmitEvent } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/Button";
import { areas } from "@/content/areas";
import { bookingText as text } from "@/content/booking-form";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type { ServiceSlug } from "@/content/types";
import { BookingFailed } from "./BookingFailed";
import { BookingSent } from "./BookingSent";
import { Field } from "./Field";
import { TrapField } from "./TrapField";
import {
  checkRequest,
  NOT_SURE,
  OTHER_AREA,
  type FieldErrors,
  type RepairRequest,
} from "./request-schema";
import { sendRequest } from "./send-request";

type BookingFormProps = {
  /** Already chosen on this page or in the problem picker. The visitor can change it. */
  service?: ServiceSlug | typeof NOT_SURE;
  /** The picker's answer. It follows the picker until the visitor edits it. */
  problem?: string;
};

type Status =
  | { name: "editing" | "sending" }
  | { name: "sent"; request: RepairRequest }
  | { name: "failed"; reason: "email" | "limit"; request: RepairRequest | undefined };

const readValues = (form: HTMLFormElement) => Object.fromEntries(new FormData(form));

function focusFirstError(form: HTMLFormElement) {
  form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
}

const neverChanges = () => () => {};

/** The fields keep their own values, so nothing here can clear what was typed. */
export function BookingForm({ service, problem = "" }: BookingFormProps) {
  const [status, setStatus] = useState<Status>({ name: "editing" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const isSending = useRef(false);
  const serviceSelect = useRef<HTMLSelectElement>(null);
  const givenService = useRef(service);
  // Until the page's code has loaded, sending is off: the browser alone would leave the page.
  const isReady = useSyncExternalStore(
    neverChanges,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (givenService.current === service) return;
    givenService.current = service;
    if (serviceSelect.current && service) serviceSelect.current.value = service;
  }, [service]);

  if (status.name === "sent") {
    return <BookingSent request={status.request} onAgain={() => setStatus({ name: "editing" })} />;
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // A ref, because a second click can arrive before the page is drawn again.
    if (isSending.current) return;

    const form = event.currentTarget;
    const values = readValues(form);
    const checked = checkRequest(values);
    if (!checked.isValid) {
      flushSync(() => {
        setErrors(checked.errors);
        setStatus({ name: "editing" });
      });
      focusFirstError(form);
      return;
    }

    isSending.current = true;
    setErrors({});
    setStatus({ name: "sending" });
    const response = await sendRequest(values);
    isSending.current = false;

    switch (response.status) {
      case "sent":
        setStatus({ name: "sent", request: checked.request });
        break;
      case "invalid":
        flushSync(() => {
          setErrors(response.errors);
          setStatus({ name: "editing" });
        });
        focusFirstError(form);
        break;
      case "limited":
      case "failed":
        setStatus({
          name: "failed",
          reason: response.status === "limited" ? "limit" : "email",
          request: checked.request,
        });
    }
  }

  /** Errors go away as they are fixed, and the WhatsApp message follows the latest answers. */
  function handleChange(event: { currentTarget: HTMLFormElement }) {
    const hasErrors = Object.keys(errors).length > 0;
    if (!hasErrors && status.name !== "failed") return;

    const checked = checkRequest(readValues(event.currentTarget));
    const remaining: FieldErrors = checked.isValid ? {} : checked.errors;
    setErrors(
      Object.fromEntries(Object.entries(remaining).filter(([name]) => Object.hasOwn(errors, name))),
    );
    if (status.name === "failed") {
      setStatus({ ...status, request: checked.isValid ? checked.request : undefined });
    }
  }

  const { fields } = text;
  return (
    // The method keeps personal details out of the address bar whatever happens.
    <form
      method="post"
      action="/api/booking"
      noValidate
      onSubmit={handleSubmit}
      onChange={handleChange}
      className="group grid gap-6 sm:grid-cols-2"
    >
      <noscript className="sm:col-span-2">
        <p className="font-medium">{text.needsJavaScript}</p>
      </noscript>

      <Field
        name="name"
        {...fields.name}
        error={errors.name}
        // As tall as the hint beside it, so the two boxes line up.
        className="sm:pt-[calc(var(--text-small)*var(--text-small--line-height))]"
      >
        {(control) => <input {...control} type="text" autoComplete="name" required />}
      </Field>
      <Field name="phone" {...fields.phone} error={errors.phone}>
        {(control) => <input {...control} type="tel" autoComplete="tel" dir="ltr" required />}
      </Field>

      <Field name="service" label={fields.service.label} error={errors.service}>
        {(control) => (
          <select {...control} ref={serviceSelect} defaultValue={service ?? ""} required>
            <option value="" disabled hidden>
              {fields.service.choose}
            </option>
            {services.map(({ slug, name }) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
            <option value={NOT_SURE}>{fields.service.notSure}</option>
          </select>
        )}
      </Field>
      <Field name="area" label={fields.area.label} error={errors.area}>
        {(control) => (
          <select {...control} defaultValue="" required>
            <option value="" disabled hidden>
              {fields.area.choose}
            </option>
            {areas.map(({ slug, name }) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
            <option value={OTHER_AREA}>{fields.area.other}</option>
          </select>
        )}
      </Field>
      <Field
        name="otherArea"
        {...fields.otherArea}
        error={errors.otherArea}
        className="hidden group-has-[option[value=other]:checked]:block sm:col-span-2"
      >
        {(control) => <input {...control} type="text" autoComplete="address-level3" />}
      </Field>

      <Field name="problem" {...fields.problem} error={errors.problem} className="sm:col-span-2">
        {(control) => <textarea {...control} rows={4} defaultValue={problem} required />}
      </Field>
      <Field
        name="preferredTime"
        {...fields.preferredTime}
        error={errors.preferredTime}
        className="sm:col-span-2"
      >
        {(control) => <input {...control} type="text" autoComplete="off" />}
      </Field>
      <TrapField />

      {status.name === "failed" && (
        <BookingFailed reason={status.reason} request={status.request} />
      )}

      <div className="flex flex-col gap-x-6 gap-y-3 sm:col-span-2 sm:flex-row sm:items-center">
        <Button
          type="submit"
          variant="primary"
          disabled={!isReady}
          // Not `disabled`, which would take the keyboard focus away.
          aria-disabled={status.name === "sending"}
          className="min-w-44 aria-disabled:cursor-progress aria-disabled:bg-ink-soft"
        >
          {status.name === "sending" ? text.sending : text.submit}
        </Button>
        <p className="text-small">
          {text.privacy}{" "}
          <Link
            href={site.footer.privacy.href}
            className="inline-flex min-h-11 items-center underline underline-offset-4"
          >
            {text.privacyLink}
          </Link>
        </p>
      </div>
      <p role="status" className="sr-only">
        {status.name === "sending" && text.sending}
      </p>
    </form>
  );
}
