import { business } from "@/content/business";
import { home } from "@/content/home";
import { services } from "@/content/services";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12">
      <p>{business.name}</p>
      <h1 className="mt-4 text-3xl font-semibold">{home.heading}</h1>
      <p className="mt-4">{home.intro}</p>
      <ul className="mt-6 list-disc pl-5">
        {services.map((service) => (
          <li key={service.slug}>{service.name}</li>
        ))}
      </ul>
    </main>
  );
}
