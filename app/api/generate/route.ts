import { NextResponse } from "next/server";
import Replicate from "replicate";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
  useFileOutput: false,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { image, style } = body;

    let prompt = "";
    // Жорстко забороняємо ШІ малювати реальні фони (заправки, дерева тощо)
    let negativePrompt = "ugly, distorted, blurry, poor quality, deformed, messy, real background, gas station, trees, people, boring, photorealistic";

    // ТУТ ПОЧИНАЄТЬСЯ МАГІЯ НА $19:
    if (style === "blueprint") {
      // Стиль 1: Голографічне креслення (як у лабораторії Залізної Людини)
      prompt = "Futuristic 3D holographic wireframe blueprint of this exact car, glowing neon white and cyan technical lines, floating in a pitch-black and dark navy void. Complex engineering schematics, HUD UI elements, masterpiece, 8k, highly detailed.";
    } else if (style === "vintage") {
      // Стиль 2: Арт у стилі завантажувального екрану GTA V
      prompt = "Grand Theft Auto V loading screen concept art of this car. Cel-shaded, thick black outlines, vibrant pop colors, Los Santos sunset in the background, comic book style digital illustration, masterpiece.";
    } else if (style === "sketch") {
      // Стиль 3: Агресивна студійна зйомка (як у дорогій рекламі)
      prompt = "Aggressive dark studio photography of this car. Dramatic rim lighting piercing the darkness, neon reflections on the metallic paint, wet floor with reflections, 8k resolution, professional automotive commercial shot.";
    } else {
      prompt = "A highly detailed, professional photograph of a car, studio lighting";
    }

    const output = await replicate.run(
      "stability-ai/sdxl:7762fd07cf82c948538e41f63f77d685e02b063e37e496e96eefd46c929f9bdc", 
      {
        input: {
          image: image, 
          prompt: prompt,
          negative_prompt: negativePrompt,
          // СИЛА 0.85: Дозволяє знищити фон, але зберегти геометрію тачки
          prompt_strength: 0.85, 
        }
      }
    );

    const finalImageUrl = Array.isArray(output) ? output[0] : output;
    return NextResponse.json({ url: finalImageUrl });

  } catch (error) {
    console.error("Помилка генерації:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}