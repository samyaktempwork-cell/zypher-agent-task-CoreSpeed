// Simple "Zypher Study Buddy" CLI agent using Zypher + OpenAI.

import {
  createZypherContext,
  ZypherAgent,
  OpenAIModelProvider,
} from "@corespeed/zypher";
import { eachValueFrom } from "rxjs-for-await";

function getRequiredEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) {
    throw new Error(`Environment variable ${name} is not set`);
  }
  return value;
}

async function readLine(promptText: string): Promise<string> {
  await Deno.stdout.write(new TextEncoder().encode(promptText));
  const buf = new Uint8Array(1024);
  const n = await Deno.stdin.read(buf);
  if (n === null) return "";
  return new TextDecoder().decode(buf.subarray(0, n)).trim();
}


const apiKey = getRequiredEnv("OPENAI_API_KEY");
const model = Deno.env.get("ZYPHER_MODEL") ?? "gpt-4.1-mini";

const zypherContext = await createZypherContext(Deno.cwd());

const provider = new OpenAIModelProvider({
  apiKey,
});

const agent = new ZypherAgent(zypherContext, provider);

let userQuestion = Deno.args.join(" ").trim();
if (!userQuestion) {
  userQuestion = await readLine(
    "What would you like to ask the Zypher Study Buddy? ",
  );
}

if (!userQuestion) {
  console.error("No question provided. Exiting.");
  Deno.exit(1);
}

console.log("────────────────────────────────────────────");
console.log("Zypher Study Buddy");
console.log("Question:", userQuestion);
console.log("Model:", model);
console.log("Answer (streaming):");
console.log("────────────────────────────────────────────");

const event$ = agent.runTask(userQuestion, model);

for await (const event of eachValueFrom(event$)) {
  if (event.type === "text") {
    await Deno.stdout.write(new TextEncoder().encode(event.content));
  }
}

console.log("\n\nDone.");
