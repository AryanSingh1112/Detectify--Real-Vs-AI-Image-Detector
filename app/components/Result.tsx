"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Analysis } from "@/types";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import Summary from "./Summary";
import Details from "./Details";
import AIDetection from "./AIDetection";

interface Suggestion {
  type: "good" | "improve";
  tip: string;
}

const Result = ({ fileId }: { fileId: string }) => {
    const router = useRouter();
    const [imageUrl, setImageUrl] = useState('');
    const [analysis, setAnalysis] = useState<{
      overallScore: number;
      classification: string;
      confidenceMessage: string;
      reasons: string[];
      authenticity: { score: number; tips: Suggestion[] };
      manipulations: { score: number; tips: Suggestion[] };
      metadata: { score: number; tips: Suggestion[] };
      compression: { score: number; tips: Suggestion[] };
      aiDetection: { score: number; tips: Suggestion[] };
    } | null>(null);
    const [feedback , setFeedback] = useState<Analysis | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    // Convex mutations
    const updateFileAnalysis = useMutation(api.files.updateFileAnalysis);

    // Only query if fileId is provided and valid
    const file = useQuery(
        api.files.getFileById,
        fileId ? { fileId: fileId as Id<"files"> } : "skip"
    );

  useEffect(() => {
    if (!fileId) {
      console.error('No fileId provided to Result component');
      return;
    }
    
    if (file) {
      setImageUrl(file.fileUrl);
      // Call the analysis API
      analyzeImage(file.fileUrl, file.fileName);
      console.log('Loaded file:', file);
    }
  }, [file, fileId]);

  const analyzeImage = async (imageUrl: string, imageName: string) => {
    try {
      setIsAnalyzing(true);
      console.log('🔬 Starting analysis for:', imageName);
      
      // Download the image and create a FormData object
      const imageResponse = await fetch(imageUrl);
      const imageBlob = await imageResponse.blob();
      
      const formData = new FormData();
      formData.append('image', imageBlob, imageName);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        console.log('✅ Analysis complete:', result);
        
        // Convert the simple model result to our expected format
        const analysisResult = {
          overallScore: result.overallScore || result.confidence, // Use overallScore if available, fallback to confidence
          classification: result.label,
          confidenceMessage: `${result.confidence}% confidence that this image is ${result.label.toLowerCase()}`,
          reasons: [`Model prediction: ${result.label} with ${result.confidence}% confidence`],
          authenticity: { score: result.overallScore || result.confidence, tips: [] },
          manipulations: { score: result.overallScore || result.confidence, tips: [] },
          metadata: { score: result.overallScore || result.confidence, tips: [] },
          compression: { score: result.overallScore || result.confidence, tips: [] },
          aiDetection: { score: result.label === 'Real' ? 100 - (result.overallScore || result.confidence) : (result.overallScore || result.confidence), tips: [] }
        };
        
        setAnalysis(analysisResult);
        
        // Save analysis results to database
        try {
          await updateFileAnalysis({
            fileId: fileId as Id<"files">,
            result: result.label, // "Real", "Uncertain", or "AI-generated"
            overallScore: result.overallScore || result.confidence
          });
          console.log('✅ Analysis saved to database');
        } catch (error) {
          console.error('❌ Failed to save analysis:', error);
        }
        
        // Store in localStorage for future reference
        localStorage.setItem(`analysis_${fileId}`, JSON.stringify(analysisResult));
      } else {
        console.error('❌ Analysis failed:', response.statusText);
      }
    } catch (error) {
      console.error('❌ Analysis error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

    // Show error if no fileId
    if (!fileId) {
        return (
            <main className="!pt-0">
                <nav className="resume-nav">
                    <Link href="/" className="back-button">
                        <img src="/icons/back.svg" alt="logo" className="w-2.5 h-2.5" />
                        <span className="text-gray-800 text-sm font-semibold">Back to Homepage</span>
                    </Link>
                </nav>
                <div className="flex items-center justify-center h-screen">
                    <p className="text-red-500">Error: No file ID provided</p>
                </div>
            </main>
        );
    }

    return (
        <main className="!pt-0">
            <nav className="resume-nav">
                <Link href="/" className="back-button">
                    <img src="/icons/back.svg" alt="logo" className="w-2.5 h-2.5" />
                    <span className="text-gray-800 text-sm font-semibold">Back to Homepage</span>
                </Link>
            </nav>
            <div className="flex flex-row w-full max-lg:flex-col-reverse">
                <section className="feedback-section bg-[url('/images/bg-small.svg')] bg-cover h-[100vh] sticky top-0 items-center justify-center">
                    {imageUrl && (
                        <div className="animate-in fade-in duration-1000 gradient-border max-sm:m-0 h-[90%] max-wxl:h-fit w-fit">
                            <img
                                src={imageUrl}
                                className="w-full h-full object-contain rounded-2xl"
                                title="AI Analysis"
                            />
                        </div>
                    )}
                </section>
                <section className="feedback-section">
                    <h2 className="text-4xl !text-black font-bold">AI Detection Review</h2>

                    {analysis ? (
                        <div className="flex flex-col gap-8 animate-in fade-in duration-1000">
                          <Summary analysis = {analysis} />
                          <AIDetection score = {analysis.aiDetection?.score || 0} suggestions = {analysis.aiDetection?.tips || []} overallScore = {analysis.overallScore || 0} />
                          <Details analysis = {analysis} />
                        </div>
                    ) : isAnalyzing ? (
                        <img src="/images/resume-scan-2.gif" className="w-full" />
                    ) : (
                        <p>Ready to analyze...</p>
                    )}
                </section>
            </div>
        </main>
    );
};

export default Result;
