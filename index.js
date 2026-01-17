import express from "express";
import OpenAI from 'openai';
import dotenv from "dotenv";
import cors from "cors";


dotenv.config();

const app = express();
const port = process.env.PORT || 3000;


// 让后端能读 JSON
app.use(express.json());
app.use(cors());

const client = new OpenAI({
  apiKey: process.env['OPENAI_API_KEY'], 
});

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.post("/api/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await client.responses.create({
      model: "gpt-4o",
      input: userMessage
    },
    {
      timeout: 3000
    }
  );

    //把 JS 对象以 JSON 格式发送到res返回
    res.json({
      reply: response.output_text
    });

  } catch (err) {
    console.error(err);
  }
});

console.log("KEY exists:", !!process.env.OPENAI_API_KEY);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});