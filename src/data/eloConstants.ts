export const CATEGORY_BASE_ELO: Record<string, number> = {
  "Arrays & Hashing": 1200,
  "Two Pointers": 1300,
  "Sliding Window": 1400,
  "Stack": 1400,
  "Binary Search": 1500,
  "Linked List": 1300,
  "Trees": 1400,
  "Heap / Priority Queue": 1600,
  "Backtracking": 1700,
  "Tries": 1600,
  "Graphs": 1600,
  "Advanced Graphs": 1900,
  "1-D Dynamic Programming": 1800,
  "2-D Dynamic Programming": 2000,
  "Greedy": 1700,
  "Intervals": 1500,
  "Math & Geometry": 1600,
  "Bit Manipulation": 1600,
};

export const SKILL_LEVEL_ELO = {
  BEGINNER: 1000,
  INTERMEDIATE: 1500,
  ADVANCED: 2000,
};

/**
 * Calculates new ELO based on problem ELO and user's performance.
 * @param userElo Current ELO of the user in this category
 * @param problemElo Base ELO of the problem (e.g. from CATEGORY_BASE_ELO)
 * @param quality SM-2 quality score (0-5)
 * @param submissionCount Number of runs/submissions (affects the outcome)
 * @returns number - The newly calculated user ELO
 */
export const calculateNewElo = (
  userElo: number, 
  problemElo: number, 
  quality: number, 
  submissionCount: number
): number => {
  // Expected score using standard ELO formula
  const expectedScore = 1 / (1 + Math.pow(10, (problemElo - userElo) / 400));
  
  // Calculate actual score (0.0 to 1.0) based on performance
  let actualScore = 0.5; // default to draw

  // Quality >= 4 is a clear win. Quality 3 is pass but struggled. < 3 is fail.
  if (quality >= 4) {
    actualScore = 1.0;
  } else if (quality === 3) {
    actualScore = 0.7; // Marginal win
  } else {
    actualScore = 0.0; // Fail
  }

  // Penalize for high submission counts
  if (actualScore > 0) {
    if (submissionCount === 1) {
      actualScore = Math.min(1.0, actualScore + 0.1); // Bonus for first try
    } else if (submissionCount > 3) {
      actualScore = Math.max(0.1, actualScore - (submissionCount - 3) * 0.1);
    }
  }

  // K-factor determines how much the ELO swings
  // Higher K for newer players, but we can use a standard K=32 for now
  const K = 32;

  // Calculate new ELO
  const newElo = userElo + K * (actualScore - expectedScore);
  
  return Math.round(newElo);
};
