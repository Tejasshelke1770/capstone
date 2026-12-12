import { ChatMistralAI } from "@langchain/mistralai";
import { createAgent } from "langchain";
import { listFiles, readFile, updateFiles } from "./tool.js";

const model = new ChatMistralAI({
  model: "mistral-medium-latest",
  apiKey: process.env.MISTRAL_API_KEY,
});

const agent = createAgent({
  model,
  tools: [listFiles, readFile, updateFiles],
});

agent.invoke({
    messages :[
        {
            role : "human",
            content : "update the theme of the project to light"
        }
    ]
})