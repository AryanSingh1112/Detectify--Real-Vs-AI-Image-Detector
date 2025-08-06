import { Analysis } from '@/types';

export const datas: Analysis[] = [
  {
    id: "1",
    imageName: "Landscape",
    imageresult: "Real Image",
    imagePath: "/images/ai-1.png",
    feedback: {
      overallScore: 92,
      authenticity: { score: 95, tips: [] },
      manipulations: { score: 94, tips: [] },
      metadata: { score: 88, tips: [] },
      compression: { score: 91, tips: [] },
      aiDetection: { score: 93, tips: [] },
    },
  },
  {
    id: "2",
    imageName: "Ai Tree",
    imageresult: "AI Image",
    imagePath: "/images/ai-4.png",
    feedback: {
      overallScore: 35,
      authenticity: { score: 40, tips: [] },
      manipulations: { score: 30, tips: [] },
      metadata: { score: 45, tips: [] },
      compression: { score: 50, tips: [] },
      aiDetection: { score: 25, tips: [] },
    },
  },
  {
    id: "3",
    imageName: "AI Taj Mahal",
    imageresult: "Uncertain Image- Mix of ai touches",
    imagePath: "/images/ai-3.png",
    feedback: {
      overallScore: 70,
      authenticity: { score: 35, tips: [] },
      manipulations: { score: 25, tips: [] },
      metadata: { score: 20, tips: [] },
      compression: { score: 30, tips: [] },
      aiDetection: { score: 15, tips: [] },
    },
  },
  {
    id: "4",
    imageName: "Burger",
    imageresult: "Real Image",
    imagePath: "/images/ai-2.png",
    feedback: {
      overallScore: 89,
      authenticity: { score: 90, tips: [] },
      manipulations: { score: 85, tips: [] },
      metadata: { score: 87, tips: [] },
      compression: { score: 88, tips: [] },
      aiDetection: { score: 91, tips: [] },
    },
  },
  {
    id: "5",
    imageName: "Smiling Face",
    imageresult: "Uncertain- Mix of ai touches",
    imagePath: "/images/ai-5.png",
    feedback: {
      overallScore: 67,
      authenticity: { score: 45, tips: [] },
      manipulations: { score: 35, tips: [] },
      metadata: { score: 40, tips: [] },
      compression: { score: 50, tips: [] },
      aiDetection: { score: 30, tips: [] },
    },
  },
  {
    id: "6",
    imageName: "Nature",
    imageresult: "AI Image",
    imagePath: "/images/ai-6.png",
    feedback: {
      overallScore: 34,
      authenticity: { score: 97, tips: [] },
      manipulations: { score: 95, tips: [] },
      metadata: { score: 94, tips: [] },
      compression: { score: 92, tips: [] },
      aiDetection: { score: 98, tips: [] },
    },
  },
];



export const AIResponseFormat = `
interface Feedback {
  overallScore: number; // from 0 (very fake) to 100 (very real)
  
  authenticity: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string; // short title
    }[];
  };

  manipulations: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string; // short title
      explanation: string; // explain in detail here
    }[];
  };

  metadata: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string; // short title
      explanation: string; // explain in detail here
    }[];
  };

  compression: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string; // short title
      explanation: string; // explain in detail here
    }[];
  };

  aiDetection: {
    score: number;
    tips: {
      type: "good" | "improve";
      tip: string; // short title
      explanation: string; // explain in detail here
    }[];
  };
}
`;

export const prepareInstructions = ({ imageName }: { imageName: string }) =>
  `You are a forensic AI image analyst.

You have already analyzed the uploaded image named "${imageName}". Now, provide a detailed evaluation across the following five categories:

1. **Authenticity** – Natural indicators such as lighting, color consistency, symmetry, depth of field, facial anomalies, etc.
2. **Manipulations** – Detect tampering such as cloning, splicing, image overlays, or unnatural edits.
3. **Metadata** – Check for inconsistencies or absence in metadata (e.g., camera info, GPS, timestamps).
4. **Compression** – Look for visual distortions or signs of multiple compressions (e.g., artifacts, blockiness).
5. **AI Detection** – Indicate if the image shows any hallmarks of AI generation (GANs, deepfakes, etc.).

For each category:
- Give a score from 0 to 100 (0 = highly suspicious, 100 = highly real).
- Add 2–3 brief tips (type: "good" or "improve").
- For manipulations, metadata, compression, and aiDetection, each tip must include a short **title** and a 2–4 sentence **explanation** in professional forensic tone.

Use the following **strict JSON format** only — return only the object, with no backticks or extra text:

${AIResponseFormat}`;
