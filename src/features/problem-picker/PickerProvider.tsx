"use client";

import { createContext, use, useReducer, type Dispatch, type ReactNode } from "react";
import { appliances, type Appliance, type Problem } from "@/content/problem-picker";
import {
  initialPickerState,
  pickerReducer,
  type PickerAction,
  type PickerStep,
} from "./picker-state";

type PickerContextValue = {
  step: PickerStep;
  appliance: Appliance | undefined;
  problem: Problem | undefined;
  dispatch: Dispatch<PickerAction>;
};

const PickerContext = createContext<PickerContextValue | null>(null);

/** Shares the answers between the picker in the hero and the request section further down. */
export function PickerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(pickerReducer, initialPickerState);
  const appliance = appliances.find(({ id }) => id === state.applianceId);
  const problem = appliance?.problems.find(({ id }) => id === state.problemId);

  return (
    <PickerContext value={{ step: state.step, appliance, problem, dispatch }}>
      {children}
    </PickerContext>
  );
}

export function usePicker(): PickerContextValue {
  const value = use(PickerContext);
  if (!value) throw new Error("usePicker must be used inside PickerProvider");
  return value;
}
