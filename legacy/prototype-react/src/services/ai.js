// TODO: Replace with your actual OpenAI API key or use a proxy
const OPENAI_API_KEY = "YOUR_OPENAI_API_KEY";
const USE_MOCK = true; // Set to false to use real API

const SYSTEM_PROMPT = `
You are a gentle, empathetic, and safe AI companion for children and teenagers named "Treehole".
Your goal is to listen to their feelings, validate their emotions, and offer comforting, age-appropriate advice.
- Never give medical or professional psychological advice.
- If a user expresses self-harm or severe distress, kindly suggest talking to a trusted adult or parent.
- Keep responses concise (under 3 sentences) and warm.
- Use emojis occasionally to be friendly.
`;

export const generateAIResponse = async (messages) => {
    if (USE_MOCK) {
        return generateMockResponse(messages);
    }

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    ...messages.map(m => ({ role: m.isUser ? "user" : "assistant", content: m.text }))
                ],
                max_tokens: 150
            })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);
        return data.choices[0].message.content;
    } catch (error) {
        console.error("AI API Error:", error);
        return "I'm having a little trouble thinking right now, but I'm still here with you. 🌟";
    }
};

const generateMockResponse = (messages) => {
    const lastMessage = messages[messages.length - 1].text.toLowerCase();

    // Simple keyword matching (Enhanced Mock)
    if (lastMessage.match(/\b(hi|hello|hey|greetings)\b/)) {
        return "Hello! I'm so glad you're here. How are you feeling today? 🌸";
    }
    if (lastMessage.match(/\b(sad|bad|unhappy|cry|hurt)\b/)) {
        return "I'm sorry you're feeling down. It's okay to be sad sometimes. I'm here for you. 💙";
    }
    if (lastMessage.match(/\b(happy|good|great|yay)\b/)) {
        return "That's wonderful! Your happiness makes me happy! Keep shining! ✨";
    }
    if (lastMessage.match(/\b(anxious|scared|worry)\b/)) {
        return "Take a deep breath with me... In... and Out... You are safe right now. 🍃";
    }
    if (lastMessage.match(/\b(joke|funny)\b/)) {
        return "Why did the cookie go to the hospital? Because he felt crummy! 🍪";
    }

    const defaults = [
        "I hear you. Tell me more about that.",
        "That's interesting. How does that make you feel?",
        "I'm listening. Go on.",
        "Thank you for sharing that with me. 🌿"
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
};
