import 'dotenv/config';

const getDeepSeekAPIResponse = async (message) => {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "Mini Chatbot"
    },
    body: JSON.stringify({
      model: "google/gemma-3n-e2b-it:free", // DeepSeek model
      messages: [
        {
          role: "user",
          content: message
        }
      ]
    }),
  };

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", options);
    const data = await response.json();

    // Debug log full response first
    console.log("Raw API response:", JSON.stringify(data, null, 2));

    if (data.choices && data.choices.length > 0) {
      return data.choices[0].message.content;
    } else if (data.error) {
      console.error("API Error:", data.error.message);
      return `Error: ${data.error.message}`;
    } else {
      console.error("Unexpected response format");
      return null;
    }
  } catch (err) {
    console.error("Error fetching from DeepSeek:", err);
    return null;
  }
};

export default getDeepSeekAPIResponse;



// import 'dotenv/config';
  
// const getOpenAIAPIResponse = async(message) => {
//      const options = {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
//         },
//         body: JSON.stringify({
//             // model: "gpt-4o-mini",
//             model: "deepseek/deepseek-chat-v3.1:free",
//             messages: [{
//                 role:"user",
//                 content: message
//             }]
//         }),
//     };

//     try{
//         const response = await fetch("https://api.openai.com/v1/chat/completions", options);
//         const data = await response.json();
//         console.log(data.choices[0].message.content);
//         return data.choices[0].message.content; //reply
//     }catch(err){
//         console.log(err);
//     }
// }

// export default getOpenAIAPIResponse;
