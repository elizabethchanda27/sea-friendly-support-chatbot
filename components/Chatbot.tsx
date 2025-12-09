'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, Undo2, Redo2 } from 'lucide-react';
import { getTranslation } from '@/data/languages';
import { searchHealthInfo, healthInfo } from '@/data/healthInfo';
import { getMyChartResponse } from '@/data/mychartResponses';
import { matchQuestionPattern } from '@/data/quickResponses';
import { searchKnowledgeBase, getKnowledgeResponse } from '@/data/comprehensiveKnowledge';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string; // ISO string
  timeString: string; // formatted once to avoid hydration mismatch
  // Metadata for regenerating messages in different languages
  messageType?: 'welcome' | 'health' | 'mychart' | 'interpreter' | 'default' | 'user' | 'appointments' | 'technical' | 'comfort' | 'navigation' | 'features' | 'medications' | 'results' | 'family' | 'security' | 'financial' | 'emergency';
  healthInfoId?: string;
  userQuery?: string;
}

interface ChatbotProps {
  language: string;
}

export default function Chatbot({ language }: ChatbotProps) {
  const initialMessage: Message = {
    id: '1',
    text: getTranslation(language, 'welcome') + '. ' + getTranslation(language, 'typeMessage'),
    sender: 'bot',
    timestamp: new Date().toISOString(),
    timeString: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    messageType: 'welcome',
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [messageHistory, setMessageHistory] = useState<Message[][]>([[initialMessage]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevLanguageRef = useRef(language);
  const conversationContextRef = useRef<string[]>([]); // Track conversation context

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Helper function to translate a message
  const translateMessage = (msg: Message): Message => {
    if (msg.sender === 'bot' && msg.messageType) {
      // Regenerate bot messages in new language
      if (msg.messageType === 'welcome') {
        return {
          ...msg,
          text: getTranslation(language, 'welcome') + '. ' + getTranslation(language, 'typeMessage'),
        };
      } else if (msg.messageType === 'health' && msg.healthInfoId) {
        const info = healthInfo.find((h) => h.id === msg.healthInfoId);
        if (info) {
          const metaphor = info.culturalMetaphors[language] || info.culturalMetaphors.en;
          return {
            ...msg,
            text: `${info.testName}:\n\n${getTranslation(language, 'whatItMeasures')}: ${info.description}\n\n${getTranslation(language, 'whyImportant')}: ${info.whyImportant}\n\n${getTranslation(language, 'seaCommon')}: ${info.seaCommon}\n\n${getTranslation(language, 'culturalMetaphor')}: ${metaphor}`,
          };
        }
      } else if (msg.messageType === 'mychart') {
        return {
          ...msg,
          text: getTranslation(language, 'mychartInfo') || 'MyChart is your online health portal where you can view test results, schedule appointments, message your doctor, and more. How can I help you today?',
        };
      } else if (msg.messageType === 'interpreter') {
        return {
          ...msg,
          text: getTranslation(language, 'interpreterInfo') || 'I can help answer questions in your language. Would you like to request a live interpreter? You can use the "Request Interpreter" button above.',
        };
      } else if (msg.messageType === 'default') {
        return {
          ...msg,
          text: getTranslation(language, 'defaultResponse') || 'I\'m here to help you understand your health information from MyChart. You can ask me about test results, appointments, or any health questions. What would you like to know?',
        };
      } else if (['appointments', 'technical', 'comfort', 'navigation', 'features', 'medications', 'results', 'family', 'security'].includes(msg.messageType)) {
        // Translate MyChart response types
        const response = getMyChartResponse(language, msg.messageType as any);
        return {
          ...msg,
          text: response.text,
        };
      } else if (['financial', 'emergency'].includes(msg.messageType) && msg.userQuery) {
        // Regenerate knowledge base responses
        const knowledgeMatch = searchKnowledgeBase(msg.userQuery, language);
        if (knowledgeMatch) {
          return {
            ...msg,
            text: getKnowledgeResponse(knowledgeMatch, language),
          };
        }
      } else if (['financial', 'emergency'].includes(msg.messageType) && msg.userQuery) {
        // Regenerate knowledge base responses
        const knowledgeMatch = searchKnowledgeBase(msg.userQuery, language);
        if (knowledgeMatch) {
          return {
            ...msg,
            text: getKnowledgeResponse(knowledgeMatch, language),
          };
        }
      }
    }
    // User messages stay as-is (they typed them in their language)
    return msg;
  };

  // Update messages when language changes
  useEffect(() => {
    if (prevLanguageRef.current !== language) {
      setMessages((prevMessages) => prevMessages.map(translateMessage));
      // Also update history
      setMessageHistory((prevHistory) => 
        prevHistory.map((historyMessages) => historyMessages.map(translateMessage))
      );
      prevLanguageRef.current = language;
    }
  }, [language]);

  const generateResponse = (userMessage: string): { text: string; messageType: string; healthInfoId?: string } => {
    const lowerMessage = userMessage.toLowerCase().trim();
    
    // Add to conversation context (keep last 3 messages)
    conversationContextRef.current.push(lowerMessage);
    if (conversationContextRef.current.length > 3) {
      conversationContextRef.current.shift();
    }
    
    // Get recent context for better understanding
    const recentContext = conversationContextRef.current.join(' ');
    
    // FIRST: Check comprehensive knowledge base (insurance, finances, family, etc.)
    // Try with context first, then without if no match
    let knowledgeMatch = searchKnowledgeBase(recentContext + ' ' + lowerMessage, language);
    if (!knowledgeMatch) {
      knowledgeMatch = searchKnowledgeBase(lowerMessage, language);
    }
    if (knowledgeMatch) {
      return {
        text: getKnowledgeResponse(knowledgeMatch, language),
        messageType: knowledgeMatch.category as any,
      };
    }
    
    // Use pattern matching for better detection
    const patternMatch = matchQuestionPattern(lowerMessage);
    if (patternMatch === 'comfort') {
      return getMyChartResponse(language, 'comfort');
    }
    if (patternMatch === 'navigation') {
      return getMyChartResponse(language, 'navigation');
    }
    if (patternMatch === 'appointment') {
      return getMyChartResponse(language, 'appointments');
    }
    if (patternMatch === 'medications') {
      return getMyChartResponse(language, 'medications');
    }
    if (patternMatch === 'results') {
      // Don't override if it's a specific health test question
      if (!lowerMessage.match(/\b(blood pressure|cholesterol|blood sugar|glucose|hemoglobin|anemia)\b/i)) {
        return getMyChartResponse(language, 'results');
      }
    }
    if (patternMatch === 'technical') {
      if (lowerMessage.includes('mychart') || lowerMessage.includes('chart') || lowerMessage.includes('portal')) {
        return getMyChartResponse(language, 'technical');
      }
    }
    
    // Enhanced emotional support / comfort detection
    const comfortKeywords = ['scared', 'worried', 'anxious', 'nervous', 'afraid', 'frightened', 'fear', 'stress', 'stressful', 'overwhelmed', 'confused', 'helpless', 'don\'t understand', 'too complicated', 'worried about', 'concerned about', 'scared of'];
    if (comfortKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return getMyChartResponse(language, 'comfort');
    }

    // Navigation / directions
    const navigationKeywords = ['how to get', 'directions', 'where is', 'location', 'address', 'find', 'getting there', 'parking', 'drive', 'walk', 'bus', 'transportation', 'map', 'navigate'];
    if (navigationKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return getMyChartResponse(language, 'navigation');
    }

    // Appointments - more specific detection
    const appointmentKeywords = ['appointment', 'schedule', 'book', 'cancel', 'reschedule', 'visit', 'when is', 'next appointment', 'upcoming', 'make an appointment', 'see doctor', 'see the doctor', 'when can i see', 'book a visit'];
    if (appointmentKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return getMyChartResponse(language, 'appointments');
    }
    
    // Specific appointment questions
    if (lowerMessage.match(/(when|what time|what date).*(appointment|visit|see doctor)/i)) {
      return getMyChartResponse(language, 'appointments');
    }

    // Medications
    const medicationKeywords = ['medication', 'medicine', 'prescription', 'drug', 'pill', 'take medicine', 'refill', 'pharmacy'];
    if (medicationKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return getMyChartResponse(language, 'medications');
    }

    // Test results / lab results - more specific
    const resultsKeywords = ['test result', 'lab result', 'result', 'my results', 'see results', 'get results', 'when will', 'available', 'when are my', 'view results', 'check results', 'lab work', 'test came back'];
    const specificTestMentioned = lowerMessage.match(/\b(blood pressure|cholesterol|blood sugar|glucose|hemoglobin|anemia|diabetes|bp)\b/i);
    if (resultsKeywords.some(keyword => lowerMessage.includes(keyword)) && !specificTestMentioned) {
      return getMyChartResponse(language, 'results');
    }
    
    // Questions about when results will be ready
    if (lowerMessage.match(/(when|how long|how soon).*(result|available|ready|get back)/i) && !specificTestMentioned) {
      return getMyChartResponse(language, 'results');
    }

    // Family care
    const familyKeywords = ['family', 'child', 'children', 'kid', 'kids', 'son', 'daughter', 'parent', 'elderly', 'relative', 'care for'];
    if (familyKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return getMyChartResponse(language, 'family');
    }

    // Security / privacy
    const securityKeywords = ['secure', 'safe', 'privacy', 'private', 'password', 'login', 'account', 'who can see', 'access'];
    if (securityKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return getMyChartResponse(language, 'security');
    }

    // Technical / how to use MyChart - broader detection
    const technicalKeywords = ['how to use', 'how do i', 'help me', 'explain', 'show me', 'where is', 'can\'t find', 'don\'t know how', 'tutorial', 'guide', 'steps', 'features', 'what can', 'i need help', 'help with', 'unable to', 'cannot'];
    const mychartMentioned = lowerMessage.includes('mychart') || lowerMessage.includes('chart') || lowerMessage.includes('portal') || lowerMessage.includes('account') || lowerMessage.includes('login');
    if (technicalKeywords.some(keyword => lowerMessage.includes(keyword)) && mychartMentioned) {
      return getMyChartResponse(language, 'technical');
    }
    
    // Login/account issues
    if (lowerMessage.match(/(login|sign in|password|forgot|can't access|locked out|account)/i)) {
      return getMyChartResponse(language, 'technical');
    }

    // MyChart features
    if (lowerMessage.includes('mychart') || lowerMessage.includes('chart') || (lowerMessage.includes('portal') && lowerMessage.includes('health'))) {
      if (lowerMessage.includes('feature') || lowerMessage.includes('what can') || lowerMessage.includes('can i do')) {
        return getMyChartResponse(language, 'features');
      }
      return {
        text: getTranslation(language, 'mychartInfo') || 'MyChart is your online health portal where you can view test results, schedule appointments, message your doctor, and more. You can ask me about appointments, test results, medications, or how to use MyChart. How can I help you today?',
        messageType: 'mychart',
      };
    }

    // Check for health test questions (specific medical tests) - check both current message and context
    const searchQuery = recentContext + ' ' + lowerMessage;
    const foundInfo = searchHealthInfo(searchQuery);
    if (foundInfo.length > 0) {
      const info = foundInfo[0];
      const metaphor = info.culturalMetaphors[language] || info.culturalMetaphors.en;
      
      // More conversational response with follow-up
      const response = `${info.testName}:\n\n${getTranslation(language, 'whatItMeasures')}: ${info.description}\n\n${getTranslation(language, 'whyImportant')}: ${info.whyImportant}\n\n${getTranslation(language, 'seaCommon')}: ${info.seaCommon}\n\n${getTranslation(language, 'culturalMetaphor')}: ${metaphor}`;
      
      return {
        text: response,
        messageType: 'health',
        healthInfoId: info.id,
      };
    }

    // Interpreter requests
    if (lowerMessage.includes('interpreter') || lowerMessage.includes('translate') || lowerMessage.includes('language') || lowerMessage.includes('translator')) {
      return {
        text: getTranslation(language, 'interpreterInfo') || 'I can help answer questions in your language. Would you like to request a live interpreter? You can use the "Request Interpreter" button above.',
        messageType: 'interpreter',
      };
    }

    // Medical situations / symptoms / diagnosis
    const medicalKeywords = ['symptom', 'pain', 'hurt', 'ache', 'diagnosis', 'diagnosed', 'condition', 'disease', 'illness', 'sick', 'not feeling', 'feel bad', 'feeling', 'unwell', 'something wrong', 'not right'];
    if (medicalKeywords.some(keyword => lowerMessage.includes(keyword))) {
      const comfortResponse = getMyChartResponse(language, 'comfort');
      return {
        text: comfortResponse.text + '\n\n' + (language === 'vi' 
          ? 'Nếu bạn đang có các triệu chứng y tế cụ thể, vui lòng liên hệ trực tiếp với bác sĩ qua MyChart hoặc gọi phòng khám. Bạn có thể yêu cầu thông dịch viên để giúp giao tiếp.'
          : language === 'th'
          ? 'หากคุณมีอาการทางการแพทย์เฉพาะเจาะจง กรุณาติดต่อแพทย์โดยตรงผ่าน MyChart หรือโทรไปที่คลินิก คุณสามารถขอล่ามเพื่อช่วยในการสื่อสารได้'
          : language === 'hmn'
          ? 'Yog koj muaj cov symptoms, thov hu rau koj tus kws kho mob los ntawm MyChart lossis hu rau clinic. Koj tuaj yeem thov tus neeg txhais lus los pab sib tham.'
          : 'If you have specific medical symptoms, please contact your doctor directly through MyChart or call the clinic. You can request an interpreter to help communicate.'),
        messageType: 'comfort',
      };
    }

    // Complex explanations needed
    const complexKeywords = ['complicated', 'complex', 'hard to understand', 'confusing', 'don\'t get it', 'explain simply', 'simple terms', 'easy way'];
    if (complexKeywords.some(keyword => lowerMessage.includes(keyword))) {
      return {
        text: getTranslation(language, 'comfort') || 'I\'m here to help explain things in simple, easy-to-understand ways. You can ask me about:\n\n• Test results and what they mean\n• How to use MyChart\n• Medical terms explained simply\n• Appointments and visits\n\nWhat would you like me to explain? Remember, you can also request an interpreter if you\'d like to talk to someone directly.',
        messageType: 'comfort',
      };
    }

    // If we have context from previous messages, try to use it
    if (conversationContextRef.current.length > 1) {
      const contextSearch = conversationContextRef.current.join(' ');
      const contextInfo = searchHealthInfo(contextSearch);
      if (contextInfo.length > 0) {
        const info = contextInfo[0];
        const metaphor = info.culturalMetaphors[language] || info.culturalMetaphors.en;
        return {
          text: `Based on our conversation, here's information about ${info.testName}:\n\n${getTranslation(language, 'whatItMeasures')}: ${info.description}\n\n${getTranslation(language, 'whyImportant')}: ${info.whyImportant}\n\n${getTranslation(language, 'seaCommon')}: ${info.seaCommon}\n\n${getTranslation(language, 'culturalMetaphor')}: ${metaphor}`,
          messageType: 'health',
          healthInfoId: info.id,
        };
      }
    }
    
    // Generate helpful fallback function
    const generateHelpfulFallback = (
      message: string, 
      context: string, 
      lang: string
    ): { text: string; messageType: string } | null => {
      const lowerMsg = message.toLowerCase();
      
      // Financial/cost questions
      if (lowerMsg.match(/\b(cost|price|pay|money|afford|expensive|cheap|free|discount|financial|bill|owe|insurance|coverage|premium|deductible|medicaid|medicare)\b/i)) {
        const knowledgeMatch = searchKnowledgeBase(message, lang);
        if (knowledgeMatch) {
          return {
            text: getKnowledgeResponse(knowledgeMatch, lang),
            messageType: knowledgeMatch.category as any,
          };
        }
        return {
          text: lang === 'vi'
            ? 'Tôi hiểu bạn quan tâm về chi phí y tế. Có nhiều cách để được giúp đỡ:\n\n• Hầu hết bệnh viện có chương trình hỗ trợ tài chính\n• Bạn có thể yêu cầu kế hoạch thanh toán\n• Có các chương trình bảo hiểm giá cả phải chăng (Medicaid, Medicare)\n• Trung tâm y tế cộng đồng thường có giá thấp hơn\n\nBạn muốn biết thêm về bảo hiểm, hóa đơn y tế, hay hỗ trợ tài chính?'
            : lang === 'th'
            ? 'ฉันเข้าใจว่าคุณกังวลเกี่ยวกับค่ารักษาพยาบาล มีหลายวิธีที่จะได้รับความช่วยเหลือ:\n\n• โรงพยาบาลส่วนใหญ่มีโปรแกรมความช่วยเหลือทางการเงิน\n• คุณสามารถขอแผนการชำระเงิน\n• มีแผนประกันราคาไม่แพง (Medicaid, Medicare)\n• ศูนย์สุขภาพชุมชนมักมีราคาต่ำกว่า\n\nคุณต้องการทราบข้อมูลเพิ่มเติมเกี่ยวกับประกัน บิลทางการแพทย์ หรือความช่วยเหลือทางการเงินหรือไม่?'
            : lang === 'hmn'
            ? 'Kuv nkag siab hais tias koj txhawj xeeb txog medical costs. Muaj ntau txheej txheem txais kev pab:\n\n• Feem ntau hospitals muaj financial assistance programs\n• Koj tuaj yeem thov payment plans\n• Muaj affordable insurance programs (Medicaid, Medicare)\n• Community health centers feem ntau muaj nqi tsawg dua\n\nKoj xav paub ntau ntxiv txog insurance, medical bills, lossis financial assistance?'
            : 'I understand you\'re concerned about medical costs. There are many ways to get help:\n\n• Most hospitals have financial assistance programs\n• You can request payment plans\n• There are affordable insurance programs (Medicaid, Medicare)\n• Community health centers often have lower costs\n\nWould you like to know more about insurance, medical bills, or financial assistance?',
          messageType: 'financial',
        };
      }
      
      // Family/children questions
      if (lowerMsg.match(/\b(child|children|kid|kids|son|daughter|baby|infant|toddler|teen|teenager|parent|grandparent|elderly|senior|family member)\b/i)) {
        const knowledgeMatch = searchKnowledgeBase(message, lang);
        if (knowledgeMatch && (knowledgeMatch.category === 'family')) {
          return {
            text: getKnowledgeResponse(knowledgeMatch, lang),
            messageType: 'family',
          };
        }
      }
      
      return null;
    };
    
    // Intelligent fallback - try to provide helpful response even for unknown topics
    const helpfulFallback = generateHelpfulFallback(lowerMessage, recentContext, language);
    if (helpfulFallback) {
      return helpfulFallback;
    }
    
    // Ultimate comprehensive fallback - handles absolutely any question
    const allTopics = language === 'vi'
      ? `Tôi có thể giúp bạn với BẤT KỲ câu hỏi nào về sức khỏe và MyChart! Dưới đây là một số chủ đề tôi có thể hỗ trợ:\n\n**Sức khỏe & Xét nghiệm**:\n• Kết quả xét nghiệm (huyết áp, đường huyết, cholesterol, hemoglobin, thalassemia)\n• Bệnh tiểu đường, thiếu máu, và các tình trạng phổ biến ở SEA\n• Triệu chứng và khi nào cần gặp bác sĩ\n• Y học cổ truyền và chăm sóc hiện đại\n\n**Tài chính & Bảo hiểm**:\n• Bảo hiểm y tế (Medicaid, Medicare, Marketplace)\n• Hóa đơn y tế và hỗ trợ tài chính\n• Kế hoạch thanh toán\n• Chi phí và giá cả\n\n**Gia đình**:\n• Chăm sóc sức khỏe cho trẻ em\n• Giúp cha mẹ cao tuổi\n• Quản lý sức khỏe gia đình\n• Liên kết tài khoản gia đình\n\n**MyChart & Kỹ thuật**:\n• Cách sử dụng MyChart\n• Đặt lịch hẹn\n• Xem kết quả\n• Quản lý thuốc\n• Tìm đường đến phòng khám\n\n**Hỗ trợ**:\n• Yêu cầu thông dịch viên\n• Giải thích các thuật ngữ y tế phức tạp\n• An ủi và hỗ trợ tinh thần\n• Trường hợp khẩn cấp\n• Sức khỏe tinh thần\n\nHãy hỏi tôi bất cứ điều gì - tôi ở đây để giúp bạn!`
      : language === 'th'
      ? `ฉันสามารถช่วยคุณกับคำถามใดๆ เกี่ยวกับสุขภาพและ MyChart! นี่คือหัวข้อบางส่วนที่ฉันสามารถช่วยได้:\n\n**สุขภาพและการทดสอบ**:\n• ผลการทดสอบ (ความดัน น้ำตาล คอเลสเตอรอล ฮีโมโกลบิน ธาลัสซีเมีย)\n• โรคเบาหวาน โรคโลหิตจาง และภาวะที่พบบ่อยใน SEA\n• อาการและเมื่อไหร่ควรพบแพทย์\n• การแพทย์แผนโบราณและการดูแลสมัยใหม่\n\n**การเงินและประกัน**:\n• ประกันสุขภาพ (Medicaid, Medicare, Marketplace)\n• บิลทางการแพทย์และความช่วยเหลือทางการเงิน\n• แผนการชำระเงิน\n• ต้นทุนและราคา\n\n**ครอบครัว**:\n• การดูแลสุขภาพสำหรับเด็ก\n• ช่วยผู้ปกครองผู้สูงอายุ\n• จัดการสุขภาพครอบครัว\n• เชื่อมโยงบัญชีครอบครัว\n\n**MyChart และเทคนิค**:\n• วิธีใช้ MyChart\n• การนัดหมาย\n• ดูผลลัพธ์\n• จัดการยา\n• หาทางไปคลินิก\n\n**การสนับสนุน**:\n• ขอล่าม\n• อธิบายคำศัพท์ทางการแพทย์ที่ซับซ้อน\n• การปลอบใจและการสนับสนุนทางอารมณ์\n• กรณีฉุกเฉิน\n• สุขภาพจิต\n\nถามฉันอะไรก็ได้ - ฉันอยู่ที่นี่เพื่อช่วยคุณ!`
      : language === 'hmn'
      ? `Kuv tuaj yeem pab koj nrog TXHUA YAM lus nug txog kev noj qab haus huv thiab MyChart! Nov yog qee topics kuv tuaj yeem pab:\n\n**Kev Noj Qab Haus Huv & Tests**:\n• Test results (blood pressure, blood sugar, cholesterol, hemoglobin, thalassemia)\n• Diabetes, anemia, thiab conditions tshwj xeeb nyob rau hauv SEA\n• Symptoms thiab thaum twg yuav tsum pom kws kho mob\n• Traditional medicine thiab modern care\n\n**Financial & Insurance**:\n• Health insurance (Medicaid, Medicare, Marketplace)\n• Medical bills thiab financial assistance\n• Payment plans\n• Costs thiab prices\n\n**Family**:\n• Health care rau cov menyuam\n• Pab elderly parents\n• Manage family health\n• Link family accounts\n\n**MyChart & Technical**:\n• Txheej txheem siv MyChart\n• Schedule appointments\n• Saib results\n• Manage medications\n• Nrhiav kev mus rau clinic\n\n**Support**:\n• Thov interpreters\n• Qhia complex medical terms\n• Comfort thiab emotional support\n• Emergencies\n• Mental health\n\nNug kuv dab tsi kuj tau - kuv nyob no los pab koj!`
      : `I can help you with ABSOLUTELY ANY question about health and MyChart! Here are some topics I can assist with:\n\n**Health & Tests**:\n• Test results (blood pressure, blood sugar, cholesterol, hemoglobin, thalassemia)\n• Diabetes, anemia, and conditions common in SEA communities\n• Symptoms and when to see a doctor\n• Traditional medicine and modern care\n\n**Financial & Insurance**:\n• Health insurance (Medicaid, Medicare, Marketplace)\n• Medical bills and financial assistance\n• Payment plans\n• Costs and prices\n\n**Family**:\n• Health care for children\n• Helping elderly parents\n• Managing family health\n• Linking family accounts\n\n**MyChart & Technical**:\n• How to use MyChart\n• Scheduling appointments\n• Viewing results\n• Managing medications\n• Finding directions to clinic\n\n**Support**:\n• Requesting interpreters\n• Explaining complex medical terms\n• Comfort and emotional support\n• Emergencies\n• Mental health\n\nAsk me anything - I'm here to help you!`;
    
    return {
      text: allTopics,
      messageType: 'default',
    };
  };

  const saveToHistory = (newMessages: Message[]) => {
    const newHistory = messageHistory.slice(0, historyIndex + 1);
    newHistory.push([...newMessages]);
    setMessageHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setMessages([...messageHistory[newIndex]]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < messageHistory.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setMessages([...messageHistory[newIndex]]);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userQuery = input.trim();
    const userMessage: Message = {
      id: Date.now().toString(),
      text: userQuery,
      sender: 'user',
      timestamp: new Date().toISOString(),
      timeString: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messageType: 'user',
      userQuery: userQuery,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    // Update conversation context
    conversationContextRef.current.push(userQuery);
    if (conversationContextRef.current.length > 6) {
      conversationContextRef.current = conversationContextRef.current.slice(-6);
    }

    // Build conversation history for AI context
    const conversationHistory = messages
      .slice(-6) // Last 6 messages for context
      .map(msg => ({
        role: msg.sender === 'user' ? 'user' as const : 'assistant' as const,
        content: msg.text,
      }));

    try {
      // Try AI-powered response first
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userQuery,
          language,
          conversationHistory,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Chatbot received response:', {
          source: data.source,
          textLength: data.text?.length || 0,
          isAI: data.source === 'ai',
          hasError: data.error
        });
        
        if (data.error) {
          console.error('API returned error:', data.error, data.details);
        }
        
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: data.text || 'I apologize, but I could not generate a response. Please try again.',
          sender: 'bot',
          timestamp: new Date().toISOString(),
          timeString: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          messageType: data.source === 'ai' ? 'default' : (data.source.includes('health') ? 'health' : data.source.includes('mychart') ? 'mychart' : 'default') as any,
          userQuery: userQuery,
        };
        const finalMessages = [...newMessages, botResponse];
        setMessages(finalMessages);
        saveToHistory(finalMessages);
        
        // Update conversation context with bot response
        conversationContextRef.current.push(data.text);
        if (conversationContextRef.current.length > 6) {
          conversationContextRef.current = conversationContextRef.current.slice(-6);
        }
        
        setIsTyping(false);
        return;
      } else {
        console.error('API response not OK:', response.status, response.statusText);
        const errorData = await response.text();
        console.error('Error response body:', errorData);
      }
    } catch (error) {
      console.error('Error calling chat API:', error);
      // Fall through to knowledge base fallback
    }

    // Fallback to knowledge base if AI fails
    setTimeout(() => {
      const responseData = generateResponse(userQuery);
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: responseData.text,
        sender: 'bot',
        timestamp: new Date().toISOString(),
        timeString: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        messageType: responseData.messageType as any,
        healthInfoId: responseData.healthInfoId,
        userQuery: userQuery,
      };
      const finalMessages = [...newMessages, botResponse];
      setMessages(finalMessages);
      saveToHistory(finalMessages);
      setIsTyping(false);
    }, 500);
  };

  const handleClearChat = () => {
    const welcomeMessage: Message = {
      id: '1',
      text: getTranslation(language, 'welcome') + '. ' + getTranslation(language, 'typeMessage'),
      sender: 'bot',
      timestamp: new Date().toISOString(),
      timeString: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      messageType: 'welcome',
    };
    const clearedMessages = [welcomeMessage];
    setMessages(clearedMessages);
    saveToHistory(clearedMessages);
    conversationContextRef.current = []; // Clear conversation context
  };

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < messageHistory.length - 1;

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-6 h-6" />
          <h2 className="text-xl font-semibold">{getTranslation(language, 'mychartSupport')}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleUndo}
            disabled={!canUndo}
            className="text-white hover:text-primary-200 transition-colors px-3 py-2 bg-white/20 rounded-lg hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            aria-label="Undo"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleRedo}
            disabled={!canRedo}
            className="text-white hover:text-primary-200 transition-colors px-3 py-2 bg-white/20 rounded-lg hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            aria-label="Redo"
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleClearChat}
            className="text-white hover:text-primary-200 transition-colors text-base px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 font-medium"
            aria-label="Clear chat"
          >
            {getTranslation(language, 'clearChat')}
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.sender === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-800 border border-gray-200 shadow-sm'
              }`}
            >
              <p className="text-lg leading-relaxed whitespace-pre-wrap">{message.text}</p>
              <span
                className={`text-xs mt-2 block ${message.sender === 'user' ? 'text-primary-100' : 'text-gray-500'}`}
                suppressHydrationWarning
              >
                {message.timeString || ''}
              </span>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              // Auto-resize textarea
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={getTranslation(language, 'typeMessage')}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            rows={1}
            style={{ minHeight: '60px', maxHeight: '120px' }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-primary-600 text-white px-6 py-3 rounded-xl hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2 font-medium text-lg min-w-[100px] justify-center"
            aria-label="Send message"
          >
            <Send className="w-5 h-5" />
            <span className="hidden sm:inline">{getTranslation(language, 'send')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
