# Philosophical Learning Platform

## Overview

An advanced philosophical learning platform leveraging cutting-edge AI technologies to create an engaging, personalized educational experience. The platform is now ready for integration with any philosophical text or book content. Its main purpose is to facilitate deep learning and interaction with complex philosophical texts through AI-powered tools like discussion, rewriting, study guides, and testing. The business vision is to make philosophical education accessible and interactive, with market potential in academic, self-study, and research sectors.

## User Preferences

Preferred communication style: Simple, everyday language.
- Chat interface should be much larger (made 420px wide)
- User input should be a large textarea, not small input field
- Email functionality should only appear when user clicks on a specific response, not as a persistent input field
- AI responses should be very short (3-4 sentences maximum) unless user specifically asks for elaboration
- Enter key should send messages (Shift+Enter for new lines)

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Math Rendering**: KaTeX for mathematical notation display

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Session Storage**: PostgreSQL
- **Build System**: Vite for frontend, esbuild for backend bundling

### Key Features
- **Document Processing**: Structured sections with auto-generated navigation, mathematical notation rendering, responsive viewer. The platform now supports structured HTML content with proper typography and visual hierarchy for various texts, including symbolic logic and philosophical works.
- **AI Integration**: Multi-model support (DeepSeek, OpenAI GPT-4, Claude 3, Perplexity) with context-aware processing. Features dual interface types: chat for Q&A and instruction for content modification/analysis.
- **User Interface**: Navigation sidebar with auto-linked sections, runtime AI model selector, conversational chat, instruction box, and export features (PDF, email, clipboard).
- **AI-Powered Tools**:
    - **Rewriting**: Allows selection and rewriting of text passages or document chunks with custom instructions. Supports recursive rewriting.
    - **Quiz Generation**: Comprehensive system for creating multi-format quizzes (multiple choice, short answer, long answer) with automated grading and detailed feedback. Includes question type and count selection.
    - **Study Guide Generation**: Creates detailed study guides from selected text with custom instructions.
    - **Passage Discussion**: Dedicated modal for discussing specific highlighted passages with AI-generated explanations and ongoing dialogue.
    - **Podcast Generation**: Generates conversational audio-style podcast scripts from text, with actual audio generation using OpenAI's TTS and multiple voice selections. Includes in-app playback and download options.
- **Content Handling**: Implemented a robust chunking system for processing large documents, ensuring scalability and preventing payload overflow errors. Supports full document content without paywalls.
- **Authentication & Payments**: Features a comprehensive login/registration system (username/password only) and credit-based access control for AI features, integrated with PayPal for secure payment processing. Admin bypass for 'jmkuczynski' provides unlimited access for testing.
- **Text Selection Persistence**: Text selections persist after interacting with toolbar buttons (Chat, Discuss, Rewrite, Create Test, Study Guide), improving user experience.
- **Math Perfection Mode**: Toggle for displaying mathematical notation with full LaTeX/KaTeX rendering or converting to plain text.

## External Dependencies

### Core Libraries
- **@anthropic-ai/sdk**: Claude AI integration
- **@neondatabase/serverless**: PostgreSQL database connection
- **@tanstack/react-query**: Server state management and caching
- **@paypal/paypal-server-sdk**: PayPal payment processing
- **openai**: OpenAI API integration (GPT models, TTS)

### UI Components
- **@radix-ui/***: Accessible component primitives
- **class-variance-authority**: Component variant styling
- **cmdk**: Command palette functionality
- **date-fns**: Date formatting utilities
- **katex**: Mathematical notation rendering

### Development Tools
- **drizzle-kit**: Database schema management and migrations
- **tsx**: TypeScript execution for development
- **wouter**: Lightweight routing solution