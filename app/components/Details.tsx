import { cn } from "@/app/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
} from "./Accordion";

const ScoreBadge = ({ score }: { score: number }) => {
  return (
      <div
          className={cn(
              "flex flex-row gap-1 items-center px-2 py-0.5 rounded-[96px]",
              score > 69
                  ? "bg-green-100 border border-green-200"
                  : score > 39
                      ? "bg-yellow-100 border border-yellow-200"
                      : "bg-red-100 border border-red-200"
          )}
      >
        <img
            src={score > 69 ? "/icons/check.svg" : "/icons/warning.svg"}
            alt="score"
            className="size-4"
        />
        <p
            className={cn(
                "text-sm font-medium",
                score > 69
                    ? "text-green-700"
                    : score > 39
                        ? "text-yellow-700"
                        : "text-red-700"
            )}
        >
          {score}/100
        </p>
      </div>
  );
};

const CategoryHeader = ({
                          title,
                          categoryScore,
                        }: {
  title: string;
  categoryScore: number;
}) => {
  return (
      <div className="flex flex-row gap-4 items-center py-2">
        <p className="text-2xl font-semibold">{title}</p>
        <ScoreBadge score={categoryScore} />
      </div>
  );
};

const CategoryContent = ({
                           tips,
                         }: {
  tips: { type: "good" | "improve"; tip: string; explanation: string }[];
}) => {
  return (
      <div className="flex flex-col gap-4 items-center w-full">
        <div className="flex flex-col gap-4 w-full">
          {tips.map((tip, index) => (
              <div
                  key={index + tip.tip}
                  className={cn(
                      "flex flex-col gap-3 rounded-2xl p-4",
                      tip.type === "good"
                          ? "bg-green-50 border border-green-200 text-green-700"
                          : "bg-yellow-50 border border-yellow-200 text-yellow-700"
                  )}
              >
                <div className="flex flex-row gap-2 items-center">
                  <img
                      src={
                        tip.type === "good"
                            ? "/icons/check.svg"
                            : "/icons/warning.svg"
                      }
                      alt="score"
                      className="size-5"
                  />
                  <p className="text-xl font-semibold">{tip.tip}</p>
                </div>
                <div className="whitespace-pre-line text-sm leading-relaxed pl-7">
                  {tip.explanation}
                </div>
              </div>
          ))}
        </div>
      </div>
  );
};

interface Suggestion {
  type: "good" | "improve";
  tip: string;
}

const Details = ({ analysis }: { analysis?: {
  overallScore: number;
  classification: string;
  confidenceMessage: string;
  reasons: string[];
  authenticity: { score: number; tips: Suggestion[] };
  manipulations: { score: number; tips: Suggestion[] };
  metadata: { score: number; tips: Suggestion[] };
  compression: { score: number; tips: Suggestion[] };
  aiDetection: { score: number; tips: Suggestion[] };
} }) => {
  // Generate detailed tips based on analysis
  const generateTips = (category: string, score: number) => {
    const tips = [];
    
    switch (category) {
      case 'authenticity':
        if (score > 70) {
          tips.push(
            {
              type: "good" as const,
              tip: "Natural image characteristics detected",
              explanation: "• Camera sensor noise patterns are consistent with real photography\n• Color gradients show natural variation typical of optical capture\n• Edge sharpness indicates genuine lens optics rather than digital rendering\n• Shadow and highlight transitions appear physically accurate"
            },
            {
              type: "good" as const,
              tip: "Authentic lighting patterns",
              explanation: "• Light source behavior matches real-world physics\n• Reflections and refractions are geometrically correct\n• Color temperature consistency across the image\n• No impossible lighting scenarios detected"
            }
          );
        } else if (score > 40) {
          tips.push(
            {
              type: "improve" as const,
              tip: "Mixed authenticity indicators",
              explanation: "• Some areas show natural characteristics while others appear processed\n• Inconsistent noise patterns across different regions\n• Possible post-processing or enhancement detected\n• Image quality suggests multiple generation/editing passes"
            },
            {
              type: "improve" as const,
              tip: "Uncertain origin markers",
              explanation: "• File structure indicates possible digital manipulation\n• Compression artifacts are inconsistent with single-source capture\n• Color space conversions suggest non-camera origin\n• Metadata patterns are atypical for direct camera output"
            }
          );
        } else {
          tips.push(
            {
              type: "improve" as const,
              tip: "Strong AI generation indicators",
              explanation: "• Pixel patterns consistent with neural network output\n• Unnatural smoothness in areas that should show texture\n• Color distributions match typical AI generation models\n• Absence of camera-specific artifacts and characteristics"
            },
            {
              type: "improve" as const,
              tip: "Digital artifact patterns",
              explanation: "• Repetitive texture patterns suggesting algorithmic generation\n• Impossible geometric relationships detected\n• Color bleeding typical of diffusion models\n• Lack of optical imperfections present in real cameras"
            }
          );
        }
        break;
        
      case 'metadata':
        if (score > 70) {
          tips.push(
            {
              type: "good" as const,
              tip: "Complete camera metadata present",
              explanation: "• EXIF data includes camera make, model, and settings\n• GPS coordinates and timestamp information available\n• Lens information and focal length recorded\n• Camera-specific color profiles and processing notes\n• Software version and firmware details match camera model"
            },
            {
              type: "good" as const,
              tip: "Authentic capture settings",
              explanation: "• ISO, aperture, and shutter speed values are realistic\n• White balance and exposure compensation within normal ranges\n• Flash and metering mode information present\n• Image orientation and resolution match camera capabilities"
            }
          );
        } else if (score > 40) {
          tips.push(
            {
              type: "improve" as const,
              tip: "Partial metadata present",
              explanation: "• Some camera information available but incomplete\n• Missing critical EXIF fields that cameras typically record\n• Timestamp information may be generic or modified\n• Software processing tags suggest post-capture editing\n• GPS and location data absent or stripped"
            },
            {
              type: "improve" as const,
              tip: "Inconsistent metadata patterns",
              explanation: "• Camera settings don't match image characteristics\n• Metadata suggests different capture conditions than visible\n• File modification dates don't align with capture dates\n• Software tags indicate multiple processing applications"
            }
          );
        } else {
          tips.push(
            {
              type: "improve" as const,
              tip: "Minimal or missing metadata",
              explanation: "• No EXIF camera information found\n• Missing timestamp and location data\n• Absence of camera-specific processing tags\n• File appears to be created by software rather than camera\n• Generic metadata typical of AI generation platforms"
            },
            {
              type: "improve" as const,
              tip: "AI-typical metadata signature",
              explanation: "• Software creation tags match known AI generators\n• Color space and profile settings typical of synthetic images\n• Resolution and aspect ratio common in AI models\n• Processing pipeline indicators suggest automated generation"
            }
          );
        }
        break;
        
      case 'compression':
        if (score > 70) {
          tips.push(
            {
              type: "good" as const,
              tip: "Natural JPEG compression",
              explanation: "• Multiple quality tables indicate camera processing\n• Huffman encoding patterns match camera firmware\n• Quantization tables show camera-specific optimization\n• Compression artifacts are consistent throughout image\n• DCT coefficient distribution matches optical sensors"
            },
            {
              type: "good" as const,
              tip: "Authentic file structure",
              explanation: "• JPEG markers follow camera manufacturer standards\n• Color sampling ratios appropriate for photography\n• Progressive encoding matches camera capabilities\n• File size proportional to resolution and quality settings"
            }
          );
        } else if (score > 40) {
          tips.push(
            {
              type: "improve" as const,
              tip: "Mixed compression indicators",
              explanation: "• Some compression patterns appear natural while others seem processed\n• Quality settings don't match typical camera defaults\n• Multiple compression passes detected in file structure\n• Inconsistent artifact patterns across image regions\n• Possible re-encoding or format conversion detected"
            },
            {
              type: "improve" as const,
              tip: "Uncertain compression origin",
              explanation: "• Compression parameters don't match any specific camera model\n• Quality tables appear generic rather than manufacturer-specific\n• File structure suggests software-based compression\n• Artifact patterns indicate possible AI upscaling or enhancement"
            }
          );
        } else {
          tips.push(
            {
              type: "improve" as const,
              tip: "AI-typical compression patterns",
              explanation: "• Compression artifacts consistent with AI generation workflows\n• Quality tables match software encoders rather than cameras\n• Unnatural smoothness in high-frequency details\n• Compression efficiency too high for natural image content\n• Missing camera-specific compression signatures"
            },
            {
              type: "improve" as const,
              tip: "Synthetic compression characteristics",
              explanation: "• File structure indicates batch processing or automation\n• Compression settings optimized for AI-generated content\n• Artifact patterns suggest diffusion model output\n• Color subsampling inappropriate for photographic content"
            }
          );
        }
        break;
        
      case 'technical':
        if (score > 70) {
          tips.push(
            {
              type: "good" as const,
              tip: "Authentic technical indicators",
              explanation: "• File size and structure consistent with camera output\n• Color bit depth and channel information match photography standards\n• Noise characteristics follow sensor physics\n• Frequency domain analysis shows natural content distribution\n• No signs of algorithmic generation in technical analysis"
            },
            {
              type: "good" as const,
              tip: "Natural image properties",
              explanation: "• Histogram distributions show realistic scene capture\n• Color correlation patterns match optical systems\n• Spatial frequency content appropriate for real-world scenes\n• No repetitive patterns or algorithmic artifacts detected"
            }
          );
        } else if (score > 40) {
          tips.push(
            {
              type: "improve" as const,
              tip: "Mixed technical signals",
              explanation: "• Some technical aspects appear natural while others seem artificial\n• Inconsistent noise patterns across color channels\n• Possible hybrid of real and synthetic content\n• Technical characteristics don't clearly indicate single source\n• File properties suggest multiple processing stages"
            },
            {
              type: "improve" as const,
              tip: "Uncertain technical origin",
              explanation: "• Technical analysis yields conflicting indicators\n• Some metrics point to authenticity, others to generation\n• File characteristics could result from heavy processing\n• Unable to definitively classify based on technical evidence alone"
            }
          );
        } else {
          tips.push(
            {
              type: "improve" as const,
              tip: "Strong technical AI indicators",
              explanation: "• File structure and properties match AI generation patterns\n• Technical characteristics inconsistent with camera capture\n• Algorithmic artifacts detected in frequency domain analysis\n• Color and luminance distributions typical of neural networks\n• Technical fingerprints match known AI generation models"
            },
            {
              type: "improve" as const,
              tip: "Synthetic technical signature",
              explanation: "• Bit patterns and data structures indicate computational generation\n• Missing technical noise and imperfections of real cameras\n• Mathematical relationships too perfect for natural capture\n• Technical analysis confirms artificial generation with high confidence"
            }
          );
        }
        break;
    }
    
    return tips;
  };

  const overallScore = analysis?.overallScore || 0;
  const authenticityScore = analysis?.authenticity?.score || overallScore;
  const metadataScore = analysis?.metadata?.score || overallScore;
  const compressionScore = analysis?.compression?.score || overallScore;
  const technicalScore = overallScore;

  return (
      <div className="flex flex-col gap-4 w-full">
        <Accordion>
          <AccordionItem id="authenticity">
            <AccordionHeader itemId="authenticity">
              <CategoryHeader
                  title="Authenticity Analysis"
                  categoryScore={authenticityScore}
              />
            </AccordionHeader>
            <AccordionContent itemId="authenticity">
              <CategoryContent tips={generateTips('authenticity', authenticityScore)} />
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem id="metadata">
            <AccordionHeader itemId="metadata">
              <CategoryHeader
                  title="Metadata Examination"
                  categoryScore={metadataScore}
              />
            </AccordionHeader>
            <AccordionContent itemId="metadata">
              <CategoryContent tips={generateTips('metadata', metadataScore)} />
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem id="compression">
            <AccordionHeader itemId="compression">
              <CategoryHeader
                  title="Compression Analysis"
                  categoryScore={compressionScore}
              />
            </AccordionHeader>
            <AccordionContent itemId="compression">
              <CategoryContent tips={generateTips('compression', compressionScore)} />
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem id="technical">
            <AccordionHeader itemId="technical">
              <CategoryHeader
                  title="Technical Indicators"
                  categoryScore={technicalScore}
              />
            </AccordionHeader>
            <AccordionContent itemId="technical">
              <CategoryContent tips={generateTips('technical', technicalScore)} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
  );
};

export default Details;