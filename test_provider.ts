import { OpenAIProvider } from "./openai_provider.ts";

const provider = new OpenAIProvider("TEST_KEY", "gpt-4.1-mini");

console.log("Has streamChat:", typeof provider.streamChat);
console.log("Is function:", typeof provider.streamChat === "function");
console.log("model =", provider.model);
console.log("apiKey =", provider.apiKey);
