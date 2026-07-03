import Groq from "groq-sdk";
import dotenv from "dotenv"
dotenv.config()

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function main() {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
    messages: [
      {
        role: "system",
        content: "you are adi",
      },
      {
        role: "user",
        content: "when was the iphone 17 lunch",
      },
    ],
    "tools": [
      {
        "type": "function",
        "function": {
          "name": "webSearch",
          "description": "Search the latest information and realtime data in the internet",
          "parameters": {
            "type": "object",
            "properties": {
              "query": {
                "type": "string",
                "description": "Search query to serach on internet"
              }
            },
            "required": ["query"]
          }
        }
      }
    ],
    tool_choice:'auto'
  });;
  
  const toolCalls=completion.choices[0].message.tool_calls

  if(!toolCalls){
    console.log(`Assistant: ${completion.choices[0].message.content}`)
    return ;
  }

  for(const tool of toolCalls){
    console.log('tool:',tool);
    const functionName=tool.function.name;
    const functionParams=tool.function.arguments
    if(functionName=='webSearch'){
      const toolsResult=await webSearch(JSON.parse(functionParams))
      console.log('tools reulst:',toolsResult)
    }
  }
  // console.log(completion.choices[0]?.message || "");
  // console.log(JSON.stringify(completion.choices[0].message,null,2))
}

async function webSearch({query}){
  console.log('calling web search ....')
  return 'iphone 16 was lunched on 20 september 2024'
}

main();