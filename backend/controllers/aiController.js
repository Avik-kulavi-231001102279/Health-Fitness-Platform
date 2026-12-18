const { askAILifestyleAssistant } = require('../services/aiService');
const User = require('../models/User');

// Suggested prompts for the frontend UI (English by default, native language supported)
const DEFAULT_SUGGESTIONS = [
  'How much protein is in 100g chicken breast?',
  'Give me a healthy oats breakfast recipe with steps',
  'Nutrition breakdown of 2 boiled eggs',
  'Healthy high-protein dinner recipe with cooking steps',
  'How to lose fat while keeping muscle with diet and workout?'
];

// @desc    Send message or food photo to AI Coach
// @route   POST /api/ai/chat
// @access  Private
exports.chatWithCoach = async (req, res, next) => {
  try {
    const { message, image, history } = req.body;

    const hasMessage = Boolean(message && typeof message === 'string' && message.trim().length > 0);
    const hasImage = Boolean(image && typeof image === 'string' && image.trim().length > 0);

    if (!hasMessage && !hasImage) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a question or upload a food photo (অনুগ্রহ করে কোনো প্রশ্ন লিখুন অথবা খাবারের ছবি দিন).'
      });
    }

    if (hasMessage && message.length > 4000) {
      return res.status(400).json({
        success: false,
        message: 'Message is too long. Please keep queries under 4,000 characters for optimal advice.'
      });
    }

    // Retrieve sanitized user profile
    const user = await User.findById(req.user.id).select(
      'fitnessGoal dailyCalorieTarget dailyWaterTarget activityLevel foodPreference dailySleepTarget workoutExperience'
    );

    const result = await askAILifestyleAssistant({
      message: hasMessage ? message.trim() : '',
      image: hasImage ? image.trim() : null,
      history: Array.isArray(history) ? history : [],
      userProfile: user
    });

    res.json({
      success: true,
      data: {
        reply: result.reply,
        isAIGenerated: result.isAIGenerated,
        mode: result.mode,
        statusMessage: result.statusMessage,
        timestamp: new Date()
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get AI suggestions and current configuration status
// @route   GET /api/ai/status
// @access  Private
exports.getAIStatus = async (req, res) => {
  const isKeyConfigured = Boolean(
    process.env.GEMINI_API_KEY &&
    process.env.GEMINI_API_KEY.trim() !== '' &&
    process.env.GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY'
  );

  res.json({
    success: true,
    data: {
      provider: 'Google Gemini',
      model: isKeyConfigured ? 'gemini-2.0-flash / gemini-1.5-flash' : 'LifeSync Verified Health & Nutrition Engine',
      isConfigured: isKeyConfigured,
      statusMessage: isKeyConfigured
        ? 'Real AI Active: Google Gemini 2.0 Flash is connected with multimodal vision & ChatGPT-grade conversation.'
        : 'LifeSync Nutrition & Cooking Engine is active. To enable live multimodal ChatGPT/Gemini AI, add GEMINI_API_KEY in backend/.env.',
      suggestions: DEFAULT_SUGGESTIONS
    }
  });
};
