import OpenAI from "openai";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const promptopen = process.env.IMAGE_PROMPT;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const processImage = async (dimensions) => {
  try {

    const buffer2 = fs.readFileSync(dimensions.oldimg)
    console.log(dimensions.oldimg)
    const response = await openai.images.edit({
      model: "gpt-image-1",
      image: new File([buffer2], "imagen.png", { type: "image/png" }),
      prompt: promptopen, 
      size: "1536x1024",
    });
    


    const base64Data = response.data[0].b64_json;
    const buffer = Buffer.from(base64Data, "base64");


    const now = new Date();
    const timestamp = now
      .toISOString()
      .replace(/[:.]/g, "-");
    const fileName = `./downloads/output/imagen-${timestamp}.png`;


    fs.writeFileSync(fileName, buffer);

    const output = {
      "oldimg": `http://localhost:3000/${dimensions.oldimg}`,
      "newimg": `http://localhost:3000/${fileName}`
    }

    return output; 
  } catch (error) {
    console.error("Error en OpenAI Service:", error);
    throw error;
  }
};
