"use client";

import { BookingForm } from "@/features/booking/BookingForm";
import { NOT_SURE } from "@/features/booking/request-schema";
import { usePicker } from "./PickerProvider";

/** The booking form on the home page. It starts with the picker's answers. */
export function PickerBookingForm() {
  const { appliance, problem } = usePicker();
  const service = problem?.service ?? appliance?.service ?? (problem && NOT_SURE);
  const isKnown = problem && problem.id !== "not-sure";
  return <BookingForm service={service} problem={isKnown ? problem.label : undefined} />;
}
