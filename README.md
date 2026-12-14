# SkillSync

> **Connect Skills. Build Teams. Create Impact.**

SkillSync is a modern student skill-discovery platform designed to help college students find teammates with complementary skills for academic projects, hackathons, and collaborative initiatives.

## Current Scope (v1.0)

- **Landing & Auth Experience**: Futuristic dark navy/black SaaS UI with electric blue and purple gradients, custom brand mark, and interactive student-collaboration SVG illustration.
- **Student Login**: Sign in via email address or phone number, Remember Me persistence, Forgot Password modal flow, password visibility toggle, and one-click demo student credentials.
- **Student Registration**: Multi-step form organized into **Personal Information**, **Academic Information**, and **Skills & Interests** with interactive multi-select skill/interest tags, custom tag entry, password strength feedback, and full validation.
- **Extensible Architecture**: Clean separation of data (`src/data`), validation (`src/utils`), auth/storage (`src/services`), and reusable UI components (`src/components`) ready for future backend API integration, student profiles, skill discovery, and teammate matching.

## Getting Started

1. Install dependencies (requires Node.js 18+):
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
