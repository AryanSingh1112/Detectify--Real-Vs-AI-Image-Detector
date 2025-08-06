import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const { imageBase64 } = await req.json();

  const response = await fetch("https://api-inference.huggingface.co/models/orion-ai/ai-image-detector", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      inputs: imageBase64,
    }),
  });

  const result = await response.json();

  if (!Array.isArray(result)) {
    return NextResponse.json({ error: 'Failed to detect image' }, { status: 500 });
  }

  const aiScore = result.find((r: { label: string; score: number }) => r.label.toLowerCase().includes("ai"))?.score || 0;
  const finalScore = Math.round((1 - aiScore) * 100); // convert to 0–100 (real) scale

  return NextResponse.json({ score: finalScore });
}
