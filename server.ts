import {
  createZypherContext,
  ZypherAgent,
  OpenAIModelProvider
} from "@corespeed/zypher";
import { eachValueFrom } from "npm:rxjs-for-await";
import { serve } from "https://deno.land/std/http/server.ts";

const apiKey = Deno.env.get("OPENAI_API_KEY");
if (!apiKey) {
  console.error("ERROR: Set OPENAI_API_KEY");
  Deno.exit(1);
}

const model = "gpt-4.1-mini";

const context = await createZypherContext(Deno.cwd());
const provider = new OpenAIModelProvider({ apiKey });
const agent = new ZypherAgent(context, provider);

console.log("🚀 Server running at http://localhost:8000");

serve(async (req) => {
  const url = new URL(req.url);

  if (url.pathname === "/") {
    return new Response(await Deno.readTextFile("index.html"), {
      headers: { "Content-Type": "text/html" }
    });
  }

  if (url.pathname === "/style.css") {
    return new Response(await Deno.readTextFile("style.css"), {
      headers: { "Content-Type": "text/css" }
    });
  }

  if (url.pathname === "/ask" && req.method === "POST") {
    const { prompt } = await req.json();

    const event$ = agent.runTask(prompt, model);

    let fullResponse = "";

    for await (const event of eachValueFrom(event$)) {
      if (event.type === "text") {
        fullResponse += event.content;
      }
    }

    return new Response(JSON.stringify({ answer: fullResponse }), {
      headers: { "Content-Type": "application/json" }
    });
  }

  return new Response("Not Found", { status: 404 });
});
