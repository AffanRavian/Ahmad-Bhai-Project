/** The test mailbox from compose.test.yaml or compose.dev.yaml. */
export const MAILPIT_URL = process.env.MAILPIT_URL ?? "http://localhost:8025";

type MailSummary = { ID: string; Subject: string };
export type Mail = {
  ID: string;
  Subject: string;
  Text: string;
  HTML: string;
  To: { Address: string }[];
  Cc: { Address: string }[];
  Bcc: { Address: string }[];
};

async function getJson<Result>(path: string): Promise<Result> {
  const response = await fetch(MAILPIT_URL + path);
  if (!response.ok) throw new Error(`Mailpit answered ${response.status}`);
  return response.json() as Promise<Result>;
}

/** Finds the emails that contain a word. Each test puts a word of its own in its request. */
export async function findMail(word: string): Promise<Mail[]> {
  const query = encodeURIComponent(`"${word}"`);
  const { messages } = await getJson<{ messages: MailSummary[] }>(`/api/v1/search?query=${query}`);
  return Promise.all(messages.map(({ ID }) => getJson<Mail>(`/api/v1/message/${ID}`)));
}
