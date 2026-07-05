import Groq from "groq-sdk";
import dotenv from "dotenv"
dotenv.config()
import tavilyService from "./tavily.js";
import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";





const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

export async function main() {
    const rl = readline.createInterface({ input, output });
    let message = [
        {
            role: "system",
            content: `you are smart personal assiatent and your name is Rohan ! 
                1. current date and time is ${new Date().toUTCString()}
            `,
        },
        // {
        //     role: "user",
        //     content: "what is the current weather in mumbai",
        // },
    ]
    while (true) {
        const question = await rl.question("YOU : ");
        if(question=='bye' || question=='exits'){
            break;
        }
        message.push({
            role:"user",
            content:question
        })
        // let count=0;
        while (true) {
            // count+=1
            // console.log(`Count${count}: message: ${JSON.stringify(message,null,2)}`)
            const completion = await groq.chat.completions.create({
                model: "llama-3.3-70b-versatile",
                temperature: 0,
                messages: message,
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
                tool_choice: 'auto'
            });;

            const toolCalls = completion.choices[0].message.tool_calls

            //assistant message
            message.push(completion.choices[0].message)

            if (!toolCalls) {
                console.log(`Assistant: ${completion.choices[0].message.content}`)
                break;
            }

            for (const tool of toolCalls) {
                // console.log('tool:', tool);
                const functionName = tool.function.name;
                const functionParams = tool.function.arguments
                if (functionName == 'webSearch') {
                    const toolsResult = await webSearch(JSON.parse(functionParams))

                    message.push({
                        tool_call_id: tool.id,
                        role: 'tool',
                        name: functionName,
                        content: toolsResult
                    })
                    // console.log('tools reulst:',toolsResult)
                }
            }

        }
    }
    rl.close()


    // console.log(JSON.stringify(completion2.choices[0].message, null, 2));
}

async function webSearch({ query }) {
    console.log('calling web search ....')
    const tavilyResponse = await tavilyService.search(query)
    const finalResult = tavilyResponse.results.map(item => item.content).join('\n');

    // console.log(finalResult)
    // console.log("tavily response",tavilyResponse)
    return finalResult
}

main();