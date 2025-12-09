// Common question patterns for better matching
export const questionPatterns: Record<string, string[]> = {
  // Appointment patterns
  appointment: [
    'schedule', 'book', 'make', 'set up', 'arrange', 'plan', 'when', 'cancel', 'change', 'reschedule',
    'next visit', 'upcoming', 'appointment time', 'appointment date', 'when is my', 'my appointment',
  ],
  
  // Test results patterns  
  results: [
    'results', 'lab results', 'test results', 'my results', 'when will', 'available', 'ready',
    'see my', 'check my', 'view my', 'get my', 'when are', 'when can i',
  ],
  
  // Medications patterns
  medications: [
    'medication', 'medicine', 'prescription', 'refill', 'pill', 'drug', 'take medicine',
    'my medications', 'my medicine', 'pharmacy', 'prescribed', 'dosage',
  ],
  
  // Technical help patterns
  technical: [
    'how to', 'how do i', 'how can i', 'help me', 'i can\'t', 'i don\'t know', 'don\'t understand',
    'show me', 'where do i', 'where is', 'tutorial', 'guide', 'instructions', 'steps',
  ],
  
  // Navigation patterns
  navigation: [
    'where is', 'how to get', 'directions', 'location', 'address', 'find', 'getting there',
    'parking', 'drive', 'walk', 'bus', 'train', 'transportation', 'map', 'navigate',
  ],
  
  // Comfort/emotional
  comfort: [
    'scared', 'worried', 'anxious', 'nervous', 'afraid', 'frightened', 'fear', 'stress',
    'stressful', 'overwhelmed', 'confused', 'helpless', 'don\'t understand', 'complicated',
    'too much', 'hard', 'difficult', 'worried about', 'concerned', 'afraid of',
  ],
};

export function matchQuestionPattern(query: string): string | null {
  const lowerQuery = query.toLowerCase();
  
  for (const [category, patterns] of Object.entries(questionPatterns)) {
    for (const pattern of patterns) {
      if (lowerQuery.includes(pattern)) {
        return category;
      }
    }
  }
  
  return null;
}

