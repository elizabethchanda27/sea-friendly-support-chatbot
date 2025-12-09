import { NextRequest, NextResponse } from "next/server";
import {
  searchKnowledgeBase,
  getKnowledgeResponse,
} from "@/data/comprehensiveKnowledge";
import { searchHealthInfo } from "@/data/healthInfo";
import { getMyChartResponse } from "@/data/mychartResponses";

export async function POST(request: NextRequest) {
  // Parse request body once and store it for use in catch block
  let requestBody: {
    message: string;
    language: string;
    conversationHistory: any[];
  } | null = null;
  let message = "";
  let language = "en";
  let conversationHistory: any[] = [];

  // Optional local-only mode to bypass external AI calls
  const localOnly =
    process.env.LOCAL_ONLY === "true" ||
    process.env.NEXT_PUBLIC_LOCAL_ONLY === "true";

  try {
    requestBody = await request.json();
    message = requestBody?.message || "";
    language = requestBody?.language || "en";
    conversationHistory = requestBody?.conversationHistory || [];

    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // First, search our knowledge base for relevant information
    // Priority: MyChart > Health Tests > Knowledge Base
    const lowerMessage = message.toLowerCase().trim();

    // Check for simple greetings first - these should go straight to AI
    const isGreeting = lowerMessage.match(
      /^(hi|hello|hey|greetings|good morning|good afternoon|good evening|xin chào|สวัสดี|nyob zoo)$/i
    );

    // Helper function to detect MyChart category from message
    const detectMyChartCategory = (msg: string): string | null => {
      const lower = msg.toLowerCase();

      // MUST include MyChart/chart/portal keywords for technical questions
      const hasMyChartKeyword =
        lower.includes("mychart") ||
        lower.includes("chart") ||
        lower.includes("portal") ||
        lower.includes("health portal");

      // Technical/how to use questions - STRICT: must mention MyChart
      if (
        hasMyChartKeyword &&
        lower.match(
          /\b(how to use|how do i use|how do you use|help me use|explain how|show me how|tutorial|guide|steps|login|sign in|password|forgot|can't access|locked out|account|navigate|find|where|what is|what's)\b/i
        )
      ) {
        return "technical";
      }

      // General "use" questions about MyChart
      if (hasMyChartKeyword && lower.match(/\b(use|using|utilize)\b/i)) {
        return "technical";
      }

      // E-visit / Video visit questions
      if (
        lower.match(
          /\b(e.?visit|evisit|video visit|telehealth|online visit|virtual visit|remote visit)\b/i
        )
      ) {
        return "features"; // E-visits are a feature
      }

      // Appointment questions
      if (
        lower.match(
          /\b(schedule|appointment|book|make appointment|reschedule|cancel|visit|see doctor)\b/i
        )
      ) {
        return "appointments";
      }

      // Feature questions
      if (
        lower.match(/\b(feature|what can|can i do|all in one|everything)\b/i) &&
        (lower.includes("mychart") || lower.includes("chart"))
      ) {
        return "features";
      }

      // Medication questions
      if (lower.match(/\b(medication|prescription|refill|pharmacy|drug)\b/i)) {
        return "medications";
      }

      // App download/install (assume MyChart app)
      if (
        lower.includes("app") &&
        lower.match(/\b(download|install|get)\b/i) &&
        (hasMyChartKeyword ||
          lower.includes("my chart") ||
          lower.includes("my-chart") ||
          lower.includes("health"))
      ) {
        return "technical";
      }

      // Test results questions (plural/singular)
      if (
        lower.match(
          /\b(test result|test results|lab result|lab results|view results|see results|get results|result available)\b/i
        )
      ) {
        return "results";
      }

      // Family questions
      if (
        lower.match(
          /\b(family|child|children|parent|elderly|family member|caregiver)\b/i
        )
      ) {
        return "family";
      }

      // Security questions
      if (
        lower.match(/\b(security|privacy|data protection|confidentiality)\b/i)
      ) {
        return "security";
      }

      // Navigation questions - must be about MyChart or appointments
      if (
        (hasMyChartKeyword ||
          lower.includes("appointment") ||
          lower.includes("clinic")) &&
        lower.match(
          /\b(location|address|directions|how to get|parking|where is)\b/i
        )
      ) {
        return "navigation";
      }

      // General MyChart questions - catch-all for any MyChart mention
      if (hasMyChartKeyword) {
        return "technical"; // Default to technical for general MyChart questions
      }

      return null;
    };

    // Check for MyChart questions first (highest priority)
    // STRICT: Must check for MyChart keywords BEFORE anything else
    const hasMyChartKeyword =
      lowerMessage.includes("mychart") ||
      lowerMessage.includes("chart") ||
      lowerMessage.includes("portal") ||
      lowerMessage.includes("health portal");
    const mychartCategory = detectMyChartCategory(message);
    const mychartResponse = mychartCategory
      ? getMyChartResponse(language, mychartCategory as any)
      : null;

    // If MyChart is mentioned, prioritize it and skip knowledge base search
    let healthInfo: any[] = [];
    let knowledgeMatch = null;

    // For greetings, skip all searches and go straight to AI
    if (isGreeting) {
      healthInfo = [];
      knowledgeMatch = null;
    } else if (hasMyChartKeyword || mychartCategory) {
      // MyChart question - skip knowledge base to avoid false matches
      // Only search health info if it's a specific test question
      if (
        !lowerMessage.match(
          /\b(blood pressure|cholesterol|blood sugar|glucose|hemoglobin|anemia|diabetes|thalassemia)\b/i
        )
      ) {
        healthInfo = [];
      } else {
        healthInfo = searchHealthInfo(message);
      }
    } else {
      // Not a MyChart question - search both health info and knowledge base
      // But only if the message is substantial (more than just a word or two)
      if (
        lowerMessage.split(/\s+/).length > 2 ||
        lowerMessage.match(
          /\b(help|question|need|want|tell|explain|what|how|why|when|where)\b/i
        )
      ) {
        try {
          healthInfo = searchHealthInfo(message);
        } catch (e) {
          console.error("Error searching health info:", e);
          healthInfo = [];
        }
        try {
          knowledgeMatch = searchKnowledgeBase(message, language);
        } catch (e) {
          console.error("Error searching knowledge base:", e);
          knowledgeMatch = null;
        }
      }
    }

    // Build context from knowledge base - prioritize MyChart
    let context = "";
    let primaryContext = "";

    // MyChart questions get highest priority
    if (mychartResponse || mychartCategory) {
      if (mychartResponse) {
        primaryContext = `PRIMARY CONTEXT - MyChart Information:\n${mychartResponse.text}\n\n`;
      } else {
        primaryContext = `PRIMARY CONTEXT - MyChart Information:\nMyChart is your online health portal where you can view test results, schedule appointments, message your doctor, manage medications, and access your health information. You can use it on your computer or mobile app.\n\n`;
      }
    }

    // Health test information
    if (healthInfo.length > 0) {
      const info = healthInfo[0];
      const metaphor =
        info.culturalMetaphors[language] || info.culturalMetaphors.en;
      context += `Health Test Information:\nTest: ${info.testName}\nDescription: ${info.description}\nWhy Important: ${info.whyImportant}\nCommon in SEA: ${info.seaCommon}\nCultural Understanding: ${metaphor}\n\n`;
    }

    // Knowledge base (only if not a MyChart question)
    if (
      knowledgeMatch &&
      !lowerMessage.includes("mychart") &&
      !lowerMessage.includes("chart") &&
      !lowerMessage.includes("portal")
    ) {
      context += `Additional Information:\n${getKnowledgeResponse(
        knowledgeMatch,
        language
      )}\n\n`;
    }

    // Build conversation history for context
    let historyContext = "";
    try {
      if (conversationHistory && Array.isArray(conversationHistory)) {
        historyContext = conversationHistory
          .slice(-4) // Last 4 messages for context
          .map(
            (msg: { role: string; content: string }) =>
              `${msg.role}: ${msg.content}`
          )
          .join("\n");
      }
    } catch (e) {
      console.error("Error building history context:", e);
      historyContext = "";
    }

    // Prepare the prompt for OpenAI
    const systemPrompt = `You are a helpful, culturally sensitive health support chatbot designed specifically for Southeast Asian (SEA) communities. Your role is to:

1. Answer health-related questions with empathy and cultural understanding
2. Explain medical information in simple, easy-to-understand terms
3. Use cultural metaphors when appropriate (especially from traditional SEA medicine)
4. Be supportive and comforting, especially for scared or anxious patients
5. Help users understand MyChart and navigate healthcare systems
6. Provide information about insurance, financial assistance, and family care
7. Always be respectful of cultural traditions while integrating modern medicine

Guidelines:
- Be VERY conversational, interactive, and engaging - like talking to a helpful friend
- Ask follow-up questions to better understand what the user needs
- Provide step-by-step instructions when explaining how to do something
- Use the provided context information when available, but answer the SPECIFIC question asked
- If the user asks "how do I use MyChart", focus on MyChart features and usage, NOT other topics
- If you don't know something specific, guide them to ask their doctor
- Always remind users they can request an interpreter
- Be culturally sensitive - acknowledge that traditional medicine and modern medicine can work together
- For SEA communities, be aware that some health conditions (like diabetes, thalassemia) are more common
- Be supportive and non-judgmental
- Make responses feel natural and conversational, not like reading from a manual

Current language: ${
      language === "vi"
        ? "Vietnamese"
        : language === "th"
        ? "Thai"
        : language === "hmn"
        ? "Hmong"
        : "English"
    }
Respond in the user's selected language.`;

    // For greetings, provide a friendly welcome without context
    let userPrompt: string;
    if (isGreeting) {
      userPrompt = `User said: ${message}\n\nPrevious conversation:\n${historyContext}\n\nPlease provide a warm, friendly greeting in ${
        language === "vi"
          ? "Vietnamese"
          : language === "th"
          ? "Thai"
          : language === "hmn"
          ? "Hmong"
          : "English"
      }. Introduce yourself as a health support chatbot for the Southeast Asian community. Ask how you can help them today with their health questions or MyChart. Be warm and welcoming.`;
    } else if (primaryContext || context) {
      userPrompt = `${primaryContext}${context}\n\nUser Question: ${message}\n\nPrevious conversation:\n${historyContext}\n\nIMPORTANT: Answer the user's question directly and conversationally. 
- If the question is about e-visits, video visits, or telehealth, explain what they are and how to use them in MyChart
- If the question is about MyChart features, focus specifically on what they asked about
- If the question is about appointments, provide step-by-step instructions
- Be interactive, ask follow-up questions, and provide step-by-step guidance when appropriate
- Use the context information above, but make your response natural and conversational
- If the context mentions e-visits or video visits, make sure to explain them clearly`;
    } else {
      userPrompt = `User Question: ${message}\n\nPrevious conversation:\n${historyContext}\n\nPlease provide a helpful, culturally sensitive, and interactive response to the user's question. Be conversational and ask follow-up questions to better help them. If the question is about e-visits, video visits, or telehealth, explain what they are and how to schedule them through MyChart.`;
    }

    // Preferred order: Gemini -> local fallback
    const geminiKey = process.env.GEMINI_API_KEY;

    console.log("🔑 API Key check:", {
      geminiKey: !!geminiKey,
      message: message.substring(0, 50),
      isGreeting: !!isGreeting,
      localOnly,
    });

    const combinedPrompt = `${systemPrompt}\n\n${userPrompt}`;

    // 1) Try Gemini (v1). Use env override if provided, else try common models.
    if (!localOnly && geminiKey) {
      const envModel = process.env.GEMINI_MODEL;
      const geminiModels = envModel
        ? [envModel]
        : [
            "gemini-1.5-flash-latest",
            "gemini-1.5-flash",
            "gemini-1.5-flash-8b-latest",
            "gemini-pro",
            "gemini-1.0-pro",
          ];

      for (const model of geminiModels) {
        try {
          console.log(`✨ Calling Gemini (${model})...`);
          const geminiResponse = await fetch(
            `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${geminiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ parts: [{ text: combinedPrompt }] }],
                generationConfig: {
                  temperature: 0.8,
                  maxOutputTokens: 1500,
                },
              }),
            }
          );

          console.log("Gemini response status:", geminiResponse.status);

          if (geminiResponse.ok) {
            const geminiData = await geminiResponse.json();
            const geminiText =
              geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
            if (geminiText) {
              console.log("✅ Gemini response received.");
              return NextResponse.json({
                text: geminiText,
                source: "ai_gemini",
              });
            }
            console.warn("Gemini response missing text, trying next model");
          } else {
            const errText = await geminiResponse
              .text()
              .catch(() => "unknown error");
            console.error(
              `Gemini API error (${model}):`,
              geminiResponse.status,
              errText
            );
          }
        } catch (geminiError) {
          console.error(`❌ Gemini call failed (${model}):`, geminiError);
        }
      }
    }

    // 2) Local fallback
    console.log(
      "❌ No working AI provider found (Gemini failed or missing), using fallback"
    );
    if (mychartResponse) {
      return NextResponse.json({
        text: mychartResponse.text,
        source: "mychart",
      });
    }
    if (healthInfo.length > 0) {
      const info = healthInfo[0];
      const metaphor =
        info.culturalMetaphors[language] || info.culturalMetaphors.en;
      return NextResponse.json({
        text: `${info.testName}:\n\nWhat it measures: ${info.description}\n\nWhy it's important: ${info.whyImportant}\n\nCommon in SEA communities: ${info.seaCommon}\n\nCultural understanding: ${metaphor}`,
        source: "health_info",
      });
    }
    if (knowledgeMatch) {
      return NextResponse.json({
        text: getKnowledgeResponse(knowledgeMatch, language),
        source: "knowledge_base",
      });
    }
    return NextResponse.json({
      text:
        language === "vi"
          ? "Tôi có thể giúp bạn với các câu hỏi về sức khỏe và MyChart. Bạn có thể hỏi tôi về kết quả xét nghiệm, bảo hiểm, chăm sóc gia đình, hoặc cách sử dụng MyChart."
          : language === "th"
          ? "ฉันสามารถช่วยคุณกับคำถามเกี่ยวกับสุขภาพและ MyChart คุณสามารถถามฉันเกี่ยวกับผลการทดสอบ ประกัน การดูแลครอบครัว หรือวิธีใช้ MyChart"
          : language === "hmn"
          ? "Kuv tuaj yeem pab koj nrog lus nug txog kev noj qab haus huv thiab MyChart. Koj tuaj yeem nug kuv txog test results, insurance, family care, lossis txheej txheēm siv MyChart."
          : "I can help you with questions about health and MyChart. You can ask me about test results, insurance, family care, or how to use MyChart.",
      source: "fallback",
    });
  } catch (error) {
    console.error("❌ Chat API error:", error);
    console.error(
      "Error details:",
      error instanceof Error ? error.message : String(error)
    );
    console.error(
      "Error stack:",
      error instanceof Error ? error.stack : "No stack trace"
    );

    // Fallback to knowledge base - use stored requestBody if available
    try {
      if (requestBody) {
        const { message: errorMessage, language: errorLanguage } = requestBody;
        console.log("Attempting fallback for:", errorMessage);

        try {
          const knowledgeMatch = searchKnowledgeBase(
            errorMessage,
            errorLanguage
          );
          if (knowledgeMatch) {
            console.log("Using knowledge base fallback");
            return NextResponse.json({
              text: getKnowledgeResponse(knowledgeMatch, errorLanguage),
              source: "knowledge_base_fallback",
            });
          }
        } catch (kbError) {
          console.error("Knowledge base search failed:", kbError);
        }

        // Ultimate fallback - provide a helpful response
        return NextResponse.json({
          text:
            errorLanguage === "vi"
              ? "Xin lỗi, đã xảy ra lỗi. Vui lòng thử lại. Tôi có thể giúp bạn với các câu hỏi về sức khỏe, MyChart, bảo hiểm, hoặc chăm sóc gia đình."
              : errorLanguage === "th"
              ? "ขออภัย เกิดข้อผิดพลาด กรุณาลองอีกครั้ง ฉันสามารถช่วยคุณกับคำถามเกี่ยวกับสุขภาพ MyChart ประกัน หรือการดูแลครอบครัว"
              : errorLanguage === "hmn"
              ? "Thov txim, muaj qhov yuam kev. Thov sim dua. Kuv tuaj yeem pab koj nrog lus nug txog kev noj qab haus huv, MyChart, insurance, lossis family care."
              : "I apologize, an error occurred. Please try again. I can help you with questions about health, MyChart, insurance, or family care. What would you like to know?",
          source: "error_fallback",
        });
      }
    } catch (e) {
      console.error("Fallback also failed:", e);
    }

    // If we can't even parse the request, return a basic error
    return NextResponse.json(
      {
        error: "An error occurred while processing your request",
        details: error instanceof Error ? error.message : String(error),
        text: "I apologize, an error occurred. Please try again or refresh the page.",
        source: "error",
      },
      { status: 500 }
    );
  }
}
