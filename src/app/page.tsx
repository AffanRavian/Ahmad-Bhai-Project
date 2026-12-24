import { BreezeBands } from "@/components/sections/BreezeBands";
import { Hero } from "@/components/sections/Hero";
import { TemporaryRequest } from "@/components/sections/TemporaryRequest";
import { PickerProvider } from "@/features/problem-picker/PickerProvider";

export default function HomePage() {
  return (
    <PickerProvider>
      <BreezeBands />
      <Hero />
      <TemporaryRequest />
    </PickerProvider>
  );
}
