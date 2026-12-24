/** What is worth mentioning about a problem, in a quieter colour than its description. */
export function Detail({ label, text }: { label: string; text: string }) {
  return (
    <p className="mt-3 max-w-[46ch] text-ink-soft">
      <span className="font-medium text-ink">{label}: </span>
      {text}
    </p>
  );
}
