export function calculateNextReview(
    masteryScore: number,
    correct: boolean
): Date {
    const now = new Date();
    let daysUntilReview: number;

    if (correct) {
        // Exponential backoff for correct answers
        if (masteryScore >= 90) {
            daysUntilReview = 30; // Monthly
        } else if (masteryScore >= 75) {
            daysUntilReview = 14; // Bi-weekly
        } else if (masteryScore >= 60) {
            daysUntilReview = 7; // Weekly
        } else if (masteryScore >= 40) {
            daysUntilReview = 3; // 3 days
        } else {
            daysUntilReview = 1; // Daily
        }
    } else {
        // Bring forward for incorrect answers
        if (masteryScore < 20) {
            daysUntilReview = 0.25; // 6 hours
        } else if (masteryScore < 40) {
            daysUntilReview = 0.5; // 12 hours
        } else {
            daysUntilReview = 1; // 1 day
        }
    }

    return new Date(now.getTime() + daysUntilReview * 24 * 60 * 60 * 1000);
}

export function updateMasteryScore(
    currentScore: number,
    correct: boolean
): number {
    let newScore = currentScore;

    if (correct) {
        newScore = Math.min(100, currentScore + 10);
    } else {
        newScore = Math.max(0, currentScore - 5);
    }

    return newScore;
}
