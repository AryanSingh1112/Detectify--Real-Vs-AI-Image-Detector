import React from 'react'
import ScoreGauge from './ScoreGauge'
import ScoreBadge from './ScoreBadge';


const Category = ({ title, score }: { title: string, score: number }) => {
    const textColor = score > 70 ? 'text-green-600'
            : score > 49
        ? 'text-yellow-600' : 'text-red-600';

    return (
        <div className="resume-summary">
            <div className="category">
                <div className="flex flex-row gap-2 items-center justify-center">
                    <p className="text-2xl">{title}</p>
                    <ScoreBadge score={score} />

                </div>
                <p className="text-2xl">
                    <span className={textColor}>{score}</span>/100
                </p>
            </div>
        </div>
    )
}

interface Suggestion {
  type: "good" | "improve";
  tip: string;
}

const Summary = ({ analysis }: { analysis: {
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
    const overallScore = analysis.overallScore || 0;
    const classification = analysis.classification || 'Unknown';

    return (
        <div className="bg-white rounded-2xl shadow-md w-full">
            <div className="flex flex-row items-center p-4 gap-8">
              <ScoreGauge score = {overallScore} />

              <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold">Your Image Score</h2>
                    <p className="text-sm text-gray-500">
                        This score is calculated based on the variables listed below.
                    </p>
                </div>
            </div>


            <Category title="Authenticity" score={analysis.authenticity?.score || overallScore} />
            <Category title="Manipulations" score={analysis.manipulations?.score || overallScore} />
            <Category title="Metadata" score={analysis.metadata?.score || overallScore} />
            <Category title="AI Detection" score={analysis.aiDetection?.score || (100 - overallScore)} />
        </div>
    )
}

export default Summary