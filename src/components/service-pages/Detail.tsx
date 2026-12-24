/** What is worth mentioning about a problem, set apart from its description. */
export function Detail({ label, text }: { label: string; text: string }) {
  return (
    <p className="mt-3 border-l-4 border-sun pl-3">
      <span className="font-medium">{label}: </span>
      {text}
    </p>
  );
}
