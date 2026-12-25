import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { HomeAreas, HomeExperience } from "@/components/sections/HomeAbout";
import { HomeAcProblems } from "@/components/sections/HomeAcProblems";
import { HomeFacts } from "@/components/sections/HomeFacts";
import { HomeQuestions } from "@/components/sections/HomeQuestions";
import { HomeServices } from "@/components/sections/HomeServices";
import { HomeSteps } from "@/components/sections/HomeSteps";
import { Reviews } from "@/components/sections/Reviews";
import { BookingSection } from "@/features/booking/BookingSection";
import { PickerProvider } from "@/features/problem-picker/PickerProvider";
import { PickerBookingForm } from "@/features/problem-picker/PickerBookingForm";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <PickerProvider>
      <Hero />
      <HomeFacts />
      <HomeServices />
      <HomeAcProblems />
      <HomeExperience />
      <HomeSteps />
      <HomeAreas />
      <Reviews />
      <HomeQuestions />
      <BookingSection tone="strong">
        <PickerBookingForm />
      </BookingSection>
    </PickerProvider>
  );
}
