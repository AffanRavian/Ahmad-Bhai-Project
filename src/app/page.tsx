import { Hero } from "@/components/sections/Hero";
import { HomeAreas, HomeExperience } from "@/components/sections/HomeAbout";
import { HomeQuestions } from "@/components/sections/HomeQuestions";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeSteps } from "@/components/sections/HomeSteps";
import { Reviews } from "@/components/sections/Reviews";
import { PickerProvider } from "@/features/problem-picker/PickerProvider";
import { PickerRequest } from "@/features/problem-picker/PickerRequest";

export default function HomePage() {
  return (
    <PickerProvider>
      <Hero />
      <HomeServices />
      <HomeSteps />
      <HomeExperience />
      <HomeAreas />
      <Reviews />
      <HomeQuestions />
      <PickerRequest />
    </PickerProvider>
  );
}
