import type { FAQTranslations } from '@/types/translations';

export const faq: FAQTranslations = {
  sectionTitle: 'Meet your AI sous chef',
  pageTitle: 'FAQ - ChefChef | AI Cooking Agent for YouTube Recipes',
  pageDescription: 'Learn how ChefChef converts YouTube cooking videos into step-by-step recipes with voice control. Cook hands-free in any language.',
  items: [
    {
      question: 'Are TikTok, Instagram Reels, and YouTube Shorts good for learning to cook?',
      answer: "Short cooking videos are great for inspiration—they give you a quick idea of what a dish looks like, what ingredients go in, and how the flavors come together. But when it's time to actually cook, short videos aren't enough. The editing is fast, steps are skipped, and there's no way to follow along in real time. For actually learning to cook a dish from start to finish—spending 20 to 30 minutes working through each step—longer YouTube cooking videos are a much better resource. They show the full process: prep, technique, timing, and plating. The challenge is that even long-form videos move at the chef's pace, not yours. These chefs have practiced the dish many times—their speed comes from experience. As someone following a new recipe, you need a written recipe alongside the video, plus something that can answer your questions when you get stuck. That's exactly what ChefChef provides. Take any YouTube cooking video, and ChefChef gives you the structured recipe, step-by-step guidance synced with the video, and an AI assistant that answers your cooking questions in real time. Same great video, better cooking experience.",
    },
    {
      question: 'Is YouTube good for learning to cook?',
      answer: "YouTube is the world's largest source of cooking knowledge—hundreds of thousands of videos from professional chefs, home cooks, and food creators in every language and cuisine. The challenge is that videos are hard to follow while actually cooking: you can't scroll back to check an ingredient, the chef moves too fast, and your hands are too messy to touch the screen. ChefChef bridges this gap. It doesn't replace the video—it enhances the cooking experience around it. Convert any YouTube cooking video into a structured recipe with ingredients, steps, and timing. Follow along at your own pace with voice control. Ask questions when you're unsure. The video is still the teacher—ChefChef is the assistant that helps you actually complete the dish.",
    },
    {
      question: 'What is the best way to cook along with YouTube videos? The video goes too fast and I can\'t keep up.',
      answer: "YouTube cooking videos weren't designed for cooking along—the chef moves at their pace, not yours. These chefs have practiced the recipe many times, so what takes them 2 minutes might take you 10 as a first-timer. You're constantly pausing, rewinding, and squinting at ingredients while something's burning on the stove. ChefChef solves this by converting any YouTube cooking video into a step-by-step recipe you follow at your own pace. Each step links to the exact video timestamp, so you watch just the part you need. Voice control lets you say \"next step\" or \"repeat\" without touching your phone. The video stays as your visual guide—ChefChef handles the rest. Find inspiration on YouTube. Cook with ChefChef.",
    },
    {
      question: 'How do I turn a YouTube cooking video into a text recipe?',
      answer: "Paste any YouTube video URL into ChefChef and AI will automatically analyze the video, extracting a complete ingredient list and step-by-step recipe. No more scribbling notes while watching—in seconds, any cooking video becomes a followable text recipe with ingredient amounts, cooking steps, and timing cues. It's free to use. Just paste a link and start.",
    },
    {
      question: 'Is there an AI app that organizes YouTube recipes for me?',
      answer: "That's exactly what ChefChef does. It's an AI recipe app built for YouTube cooking videos. Paste any video link and AI automatically extracts ingredients, measurements, and steps into a structured recipe. You can also save and organize recipes, use voice control while cooking, and ask AI questions in real time. Turn scattered YouTube cooking inspiration into a recipe library you'll actually cook from.",
    },
    {
      question: 'Is there a voice-controlled recipe app for cooking with messy hands?',
      answer: 'Yes. ChefChef Premium supports hands-free voice control while cooking. Hands covered in flour, garlic, or raw meat—no need to touch your phone. Say "next step" to advance, "repeat that" to hear it again, or "start timer" to begin a countdown. ChefChef listens. You cook. A truly hands-free cooking experience.',
    },
    {
      question: 'Can I ask AI questions while cooking, like "how much salt?" or "what heat level?"',
      answer: 'Yes. ChefChef Premium\'s AI Q&A feature is built for exactly this. When you\'re mid-cook and need to know "how much soy sauce?", "what temperature is medium heat?", or "how do I tell if it\'s done?"—just ask by voice or text. ChefChef understands the specific recipe you\'re making and gives context-aware answers, not generic advice. It\'s like having a chef who knows this dish standing right beside you.',
    },
    {
      question: 'My dish turned out too salty, too spicy, or too sweet—how do I fix it while cooking?',
      answer: "Every dish needs a different fix—adding water might save a soup but ruin a stir-fry; adding sugar can balance salt but doesn't work for everything. When you're cooking with ChefChef, just ask the AI \"this dish is too salty, what should I do?\" and it gives advice specific to the recipe you're making, not generic internet tips. When you need help most is while you're still cooking—that's the value of an AI sous chef.",
    },
    {
      question: "How do I translate a Japanese or Korean YouTube cooking video into an English recipe?",
      answer: "Just paste the video link into ChefChef. The AI understands cooking videos in Japanese, Korean, Chinese, Italian, and many more languages—automatically extracting the recipe and translating it into your chosen language. The most authentic ramen tutorials are in Japanese, the best kimchi recipes are in Korean, the most traditional pasta is in Italian—now language is no longer a barrier. The world's best recipes, in your language.",
    },
    {
      question: 'Is ChefChef free? What does Premium include?',
      answer: "Yes. Converting YouTube videos to recipes, step-by-step cooking guidance, and saving favorites are all free. Premium unlocks voice-controlled cooking, real-time AI Q&A while you cook, priority processing, and an ad-free experience. Start free. Upgrade when you're ready to go hands-free.",
    },
  ],
} as const;
