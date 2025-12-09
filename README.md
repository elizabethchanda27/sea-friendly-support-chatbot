# SEA-Friendly MyChart Support Chatbot

A healthcare support chatbot designed specifically for the Southeast Asian community, providing culturally-sensitive health information and language support.

## Features

- 🌏 **Multi-language Support**: Supports 10+ Southeast Asian languages including Vietnamese, Thai, Indonesian, Malay, Tagalog, Khmer, Lao, Burmese, and Hmong
- 💬 **Chat Interface**: Interactive chat session for asking health-related questions about MyChart
- 🗣️ **Interpreter Request**: Easy-to-use button to request a live interpreter
- 🏥 **Health Information**: Culturally-adapted explanations of common health tests with metaphors from traditional healing
- 👴 **Elder-Friendly Design**: Large fonts, high contrast, clear buttons optimized for senior users
- 🎨 **Beautiful UI**: Modern, accessible interface with gradient designs and smooth animations

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API key (optional - for AI-powered responses)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables (optional, for AI features):
```bash
cp .env.local.example .env.local
```
Then edit `.env.local` and add your OpenAI API key:
```
OPENAI_API_KEY=your_openai_api_key_here
```
Get your API key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

**Note**: The chatbot will work without an API key using the knowledge base, but AI-powered responses require the key.

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main page
│   └── globals.css      # Global styles
├── components/
│   ├── Chatbot.tsx           # Main chatbot component
│   ├── LanguageSelector.tsx  # Language selection dropdown
│   └── InterpreterRequest.tsx # Interpreter request modal
├── data/
│   ├── languages.ts     # Language definitions and translations
│   └── healthInfo.ts    # Health information database with cultural metaphors
└── package.json
```

## Supported Languages

- English (en)
- Vietnamese (vi) - Tiếng Việt
- Thai (th) - ไทย
- Indonesian (id) - Bahasa Indonesia
- Malay (ms) - Bahasa Melayu
- Tagalog (tl)
- Khmer (km) - ភាសាខ្មែរ
- Lao (lo) - ລາວ
- Burmese (my) - မြန်မာ
- Hmong (hmn) - Hmoob

## Health Information

The chatbot includes culturally-sensitive information about:
- Blood Pressure
- Blood Sugar (Glucose)
- Cholesterol
- Hemoglobin/Anemia

Each health topic includes:
- What the test measures
- Why it's important
- Common occurrence in SEA populations
- Cultural metaphors for understanding (e.g., Hmong traditional healing concepts)

## Building for Production

```bash
npm run build
npm start
```

## License

MIT

## Acknowledgments

Designed with care for the Southeast Asian community to improve healthcare accessibility and understanding.
