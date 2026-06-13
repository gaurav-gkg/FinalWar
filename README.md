# AspirantMind - AI Student Mental Wellness Tracker

A production-ready, beautiful, and accessible mental wellness companion for students preparing for competitive exams (JEE, NEET, UPSC, GATE, CAT, CUET). 

It helps students monitor their mental health, identify stress triggers, prevent burnout, and receive empathetic AI wellness coaching during their prep journeys.

---

## 🌟 Core Features

1. **Daily Mood Journal**
   - Log thoughts, study progress, and emotions with interactive mood selectors.
   - Dynamic history list displaying previous entries and real-time AI assessments.
2. **AI Emotion Analysis**
   - Powered by Gemini (`gemini-2.5-flash`).
   - Automatically computes stress scores (0-10), motivation levels, burnout risks, and identifies key stress triggers.
3. **AI Wellness Coach ("Serene")**
   - An empathetic chat partner trained with mental health guidelines to provide focus hacks, time management advice, and coping tips.
   - Includes safety boundaries with prompt suggestions.
4. **Stress Pattern Detection**
   - Analyzes recent journal logs to gauge major academic stressors (Exam Pressure, Fear of Failure, Family Expectations, Time Management, Lack of Confidence) on a 0-100% scale.
5. **Personalized Recommendations**
   - Interactive Box Breathing and Calm (4-7-8) breathing visualizers.
   - Micro-habit trackers to encourage hydration, revision breaks, and physical activity.
   - Coping strategies tailored to each competitive exam.

---

## 🛠️ Tech Stack
- **Core Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4 (Sage Green & Calm Blue palette)
- **Language**: TypeScript (Strict Typings)
- **AI Integrations**: Gemini API (`@google/generative-ai` SDK)
- **State Management**: React Context synced with browser `localStorage` for absolute student data privacy.
- **Testing**: Node.js Native Test Runner + `tsx`

---

## 🚀 Local Quickstart

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory and add your Gemini API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```
*(You can copy from the `.env.example` template).*

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Run Unit Tests
```bash
npm test
```

---

## 📤 Pushing to GitHub

To push the project to your GitHub repository:

1. **Initialize Git**:
   ```bash
   git init
   ```
2. **Stage and Commit Files**:
   ```bash
   git add .
   git commit -m "feat: complete AI Mental Wellness Tracker for students"
   ```
   *(Note: The `.gitignore` is pre-configured to ignore `.env.local` and prevent your API key from being exposed).*
3. **Add Remote and Push**:
   ```bash
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo-name.git
   git push -u origin main
   ```

---

## ☁️ Deploying on Vercel

Vercel provides native out-of-the-box support for Next.js App Router applications.

### Step 1: Push to GitHub
Deployments are easiest when connected directly to a GitHub repository, which triggers automatic CI/CD builds on every push.

### Step 2: Import Project on Vercel
1. Log in to [Vercel](https://vercel.com).
2. Click **Add New** > **Project**.
3. Import your GitHub repository.

### Step 3: Configure Environment Variables
Before clicking "Deploy", you must register the Gemini API key in the environment variables section:
1. In the **Environment Variables** section, enter:
   - **Key**: `GEMINI_API_KEY`
   - **Value**: `[Paste your Gemini API key]`
2. Click **Add**.

### Step 4: Deploy
Click **Deploy**. Vercel will build, optimize, and launch your application, providing a public URL (e.g. `https://aspirant-mind.vercel.app`).
