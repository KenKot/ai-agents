import OpenAI from "openai";
import "dotenv/config";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const config = {
  model: "gpt-6.3-astra",
  instructions: "You are a helpful assistant.",
};

const question = "tell me a joke";

const res = await client.responses.create({ ...config, input: question });

console.log(res.output_text);
