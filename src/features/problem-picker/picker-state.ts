import type { Appliance } from "@/content/problem-picker";

export type PickerStep = 1 | 2 | 3;

export type PickerState = {
  step: PickerStep;
  applianceId: Appliance["id"] | null;
  problemId: string | null;
};

export type PickerAction =
  | { type: "chooseAppliance"; id: Appliance["id"] }
  | { type: "chooseProblem"; id: string }
  | { type: "goTo"; step: PickerStep };

export const initialPickerState: PickerState = { step: 1, applianceId: null, problemId: null };

export function pickerReducer(state: PickerState, action: PickerAction): PickerState {
  switch (action.type) {
    case "chooseAppliance":
      return {
        step: 2,
        applianceId: action.id,
        // A problem only makes sense for the appliance it was chosen for.
        problemId: action.id === state.applianceId ? state.problemId : null,
      };
    case "chooseProblem":
      return { ...state, step: 3, problemId: action.id };
    case "goTo":
      return { ...state, step: action.step };
  }
}
