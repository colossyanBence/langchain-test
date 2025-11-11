// https://docs.langchain.com/oss/javascript/langchain/models#invocation-config

// "@langchain/core": "^1.0.4",
// "@langchain/google-genai": "^1.0.0",
// "dotenv": "^17.2.3",
// "langchain": "^1.0.4"

import 'dotenv/config';
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { createAgent } from "langchain";

const jsonSchema = {
    "type": "object",
    "description": "Contact information for a person.",
    "properties": {
        "name": {"type": "string", "description": "The name of the person"},
        "email": {"type": "string", "description": "The email address of the person"},
        "phone": {"type": "string", "description": "The phone number of the person"}
    },
    "required": ["name", "email", "phone"]
}

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  //maxOutputTokens: 2048
});

const messages = [
  {"role": "system", "content": "You capitalize every letter."},
  {"role": "user", "content": "Extract contact info from: John Doe, john@example.com, (555) 123-4567"}
];

// AGENTIC APPROACH

// const agent = createAgent({
//     model,
//     responseFormat: jsonSchema
// });
// const result = await agent.invoke({messages: messages});
// console.log(JSON.stringify(result.structuredResponse, null, 2));


// DIRECT APPROACH
const modelWithStructure = model.withStructuredOutput(
  jsonSchema,
  { method: "jsonSchema" },
);
const result = await modelWithStructure.invoke(messages);
console.log(JSON.stringify(result, null, 2));


// WRAPPED IN A FUNCTION

// const generateStructuredResponse = async (messages, schema) => {
//   const model = new ChatGoogleGenerativeAI({
//     model: "gemini-2.5-flash-lite",
//     maxOutputTokens: 2048
//   });

//   const modelWithStructure = model.withStructuredOutput(
//     schema,
//     { method: "jsonSchema" },
//   );
//   return await modelWithStructure.invoke(messages);
// };

// const result = await generateStructuredResponse(messages, jsonSchema);
// console.log(JSON.stringify(result, null, 2));