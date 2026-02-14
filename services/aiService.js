// This is a "Mock" AI service that doesn't need a key
export const getAIResponse = async (moodText) => {
    // console.log("Processing mood for AI response:", moodText); // 👈 I commented this out for you
    
    // Simple logic to make it feel "real"
    if (moodText.toLowerCase().includes("sad") || moodText.toLowerCase().includes("bad")) {
        return "I'm sorry you're feeling this way. Remember to take a deep breath and reach out to a friend.";
    } else if (moodText.toLowerCase().includes("happy") || moodText.toLowerCase().includes("good")) {
        return "That's wonderful! Keep that positive energy going today.";
    } else {
        return "Thank you for sharing your feelings. I'm here to support you on your mental health journey!";
    }
};