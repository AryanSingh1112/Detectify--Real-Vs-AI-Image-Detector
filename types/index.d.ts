// Tip types for uniform use
export type TipType = "good" | "improve";

export interface TipBasic {
  type: TipType;
  tip: string;
}

export interface TipDetailed extends TipBasic {
  explanation: string;
}

// Feedback categories
export interface FeedbackCategoryBasic {
  score: number;
  tips: TipBasic[];
}

export interface FeedbackCategoryDetailed {
  score: number;
  tips: TipDetailed[];
}

// Full Feedback structure
export interface Feedback {
  overallScore: number;

  authenticity: FeedbackCategoryBasic;

  manipulations: FeedbackCategoryDetailed;

  metadata: FeedbackCategoryDetailed;

  compression: FeedbackCategoryDetailed;

  aiDetection: FeedbackCategoryDetailed;

  // Optional ATS score (for resume cases)
  ATS?: {
    score: number;
    tips: TipBasic[];
  };
}

// Analysis for each image item
export interface Analysis {
  id: string;
  imageName: string;
  imagePath: string;
  feedback: Feedback;
  imageresult?: string;
}
