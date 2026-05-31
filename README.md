# AI Resume Builder

An intelligent resume builder powered by Google's Gemini AI. Create professional resumes with AI-generated summaries, multiple templates, and real-time preview.
## Website URL
https://ai-resume-builder-amber-nu.vercel.app
## ✨ Features

- **AI-Powered Summaries** — Auto-generate professional summaries using Gemini 2.5 Flash
- **Multiple Templates** — Classic, Modern, and Minimal resume designs
- **Live Preview** — See changes in real-time as you type
- **PDF Export** — Download your resume as a professionally formatted PDF
- **Multi-Section Editor** — Personal info, experience, education, skills, and projects
- **Responsive Design** — Works seamlessly on desktop and mobile

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **AI:** Google Gemini 2.5 Flash
- **State Management:** Zustand
- **PDF Generation:** @react-pdf/renderer
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A Gemini API key ([Get one free](https://aistudio.google.com/apikey))

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/ai-resume-builder.git
cd ai-resume-builder
npm install
```

### Environment Setup

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start building your resume.

## 📁 Project Structure

```
src/
├── app/
│   ├── api/ai/generate/   # Gemini AI API route
│   ├── editor/             # Resume editor page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Landing page
├── components/
│   ├── editor/             # Editor UI components
│   ├── forms/              # Section form components
│   ├── pdf/                # PDF export templates
│   └── templates/          # Live preview templates
├── store/                  # Zustand state management
└── types/                  # TypeScript type definitions
```

## 🌐 Deployment

### Deploy on Vercel

1. Push your code to GitHub
2. Import the repo on [Vercel](https://vercel.com)
3. Add `GEMINI_API_KEY` as an environment variable
4. Deploy!

## 📄 License

MIT
