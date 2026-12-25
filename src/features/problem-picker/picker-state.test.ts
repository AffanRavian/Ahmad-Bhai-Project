import { expect, it } from "vitest";
import { initialPickerState, pickerReducer, type PickerAction } from "./picker-state";

const run = (...actions: PickerAction[]) => actions.reduce(pickerReducer, initialPickerState);

it("moves forward with each answer", () => {
  expect(
    run({ type: "chooseAppliance", id: "ac" }, { type: "chooseProblem", id: "noise" }),
  ).toEqual({ step: 3, applianceId: "ac", problemId: "noise" });
});

it("keeps both answers when going back, and when the same appliance is chosen again", () => {
  const back = run(
    { type: "chooseAppliance", id: "ac" },
    { type: "chooseProblem", id: "noise" },
    { type: "goTo", step: 1 },
  );
  expect(back).toEqual({ step: 1, applianceId: "ac", problemId: "noise" });
  expect(pickerReducer(back, { type: "chooseAppliance", id: "ac" }).problemId).toBe("noise");
});

it("drops the problem when a different appliance is chosen", () => {
  const state = run(
    { type: "chooseAppliance", id: "ac" },
    { type: "chooseProblem", id: "leaking" },
    { type: "chooseAppliance", id: "fridge" },
  );
  expect(state).toEqual({ step: 2, applianceId: "fridge", problemId: null });
});

it("takes both answers at once without changing the step", () => {
  const state = run(
    { type: "chooseAppliance", id: "fridge" },
    { type: "answer", applianceId: "ac", problemId: "leaking" },
  );
  expect(state).toEqual({ step: 2, applianceId: "ac", problemId: "leaking" });
});
