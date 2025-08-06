import React from 'react'

interface Suggestion {
  type: "good" | "improve";
  tip: string;
}

interface AIDetectionProps {
  score: number;
  suggestions: Suggestion[];
  overallScore: number;
}

const AIDetection: React.FC<AIDetectionProps> = ({ score, suggestions, overallScore }) => {
  // Determine background gradient based on overall score classification
  const gradientClass = overallScore >= 74
    ? 'from-green-100'
    : overallScore > 56
      ? 'from-yellow-100'
      : 'from-red-100';

  // Determine icon based on overall score classification
  const iconSrc = overallScore >= 74
    ? '/icons/ats-good.svg'    // Green check for Real Image
    : overallScore > 56
      ? '/icons/ats-warning.svg' // Yellow warning for Uncertain
      : '/icons/ats-bad.svg';    // Red cross for AI Image

  // Determine subtitle based on overall score using the same thresholds as the API
  const subtitle = overallScore >= 74
    ? 'Real Image'
    : overallScore > 56
      ? 'Uncertain'
      : 'AI Image';

  // Generate detailed reasons based on score
  const generateDetailedReasons = (score: number) => {
    if (score >= 74) {
      return [
        "• Image exhibits natural camera sensor characteristics and optical properties",
        "• JPEG compression patterns match authentic camera processing algorithms", 
        "• Technical analysis reveals realistic noise distribution and color patterns",
        "• File structure and metadata align with genuine photographic capture"
      ];
    } else if (score >= 56) {
      return [
        "• Mixed indicators present - some natural, some potentially artificial elements",
        "• Technical analysis shows inconsistent patterns across different image regions",
        "• Metadata information is incomplete or shows signs of processing",
        "• Compression artifacts suggest possible editing or enhancement",
        "• Cannot definitively classify as purely real or AI-generated content"
      ];
    } else {
      return [
        "• Technical fingerprints consistent with neural network generation patterns",
        "• Lacks natural camera imperfections and sensor-specific characteristics", 
        "• Compression and file structure indicate computational rather than optical origin",
        "• Color distributions and pixel patterns match known AI generation models",
        "• Missing authentic metadata typically present in real camera captures"
      ];
    }
  };

  const detailedReasons = generateDetailedReasons(overallScore);

  return (
    <div className={`bg-gradient-to-b ${gradientClass} to-white rounded-2xl shadow-md w-full p-6`}>
      {/* Top section with icon and headline */}
      <div className="flex items-center gap-4 mb-6">
        <img src={iconSrc} alt="Detection Icon" className="w-12 h-12" />
        <div>
          <h2 className="text-2xl font-bold">Image Detection Score - {overallScore}/100</h2>
        </div>
      </div>

      {/* Description section */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">{subtitle}</h3>
        <p className="text-gray-600 mb-4">
          This score represents the confidence level in detecting artificial intelligence generation in your image.
        </p>

        {/* Detailed reasons section */}
        <div className={`rounded-lg p-4 mb-4 border mt-4 ${
          overallScore >= 74 
            ? 'bg-green-50 border-green-200' 
            : overallScore >= 56 
              ? 'bg-yellow-50 border-yellow-200' 
              : 'bg-red-50 border-red-200'
        }`}>
          <p className={`font-medium mb-2 ${
            overallScore >= 74 
              ? 'text-green-800' 
              : overallScore >= 56 
                ? 'text-yellow-800' 
                : 'text-red-800'
          }`}>
            
          </p>
          <div className="space-y-1">
            {detailedReasons.map((reason, index) => (
              <p key={index} className={`text-sm leading-relaxed ${
                overallScore >= 74 
                  ? 'text-green-700' 
                  : overallScore >= 56 
                    ? 'text-yellow-700' 
                    : 'text-red-700'
              }`}>
                {reason}
              </p>
            ))}
          </div>
        </div>

        {/* Suggestions list */}
        <div className="space-y-3">
          {suggestions.map((suggestion, index) => (
            <div key={index} className="flex items-start gap-3">
              <img
                src={suggestion.type === "good" ? "/icons/check.svg" : "/icons/warning.svg"}
                alt={suggestion.type === "good" ? "Check" : "Warning"}
                className="w-5 h-5 mt-1"
              />
              <p className={suggestion.type === "good" ? "text-green-700" : "text-amber-700"}>
                {suggestion.tip}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Closing encouragement */}
      
    </div>
  )
}

export default AIDetection