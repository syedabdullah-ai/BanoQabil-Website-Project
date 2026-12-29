// The portfolio demo deliberately does not accept student IDs, retrieve private
// records, or forward messages to third-party AI providers.
export async function handler(event) {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method Not Allowed" };
  return { statusCode: 410, headers: {"Content-Type":"application/json"}, body: JSON.stringify({reply:"The old external chat service is disabled. Use the local Demo Help panel."}) };
}
