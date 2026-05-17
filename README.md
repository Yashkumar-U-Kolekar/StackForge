# StackForge: The Anti-Vibe-Coding AI Builder

## The Problem
"Vibe coding" — asking AI to build an entire app from a single text prompt — is fundamentally unpredictable. The AI guesses your architecture, often missing critical pieces like database schemas or authentication, and routinely ignores strict constraints, resulting in disconnected code that fails in production.

## The Solution
Inspired by MIT Scratch, StackForge replaces vague text prompts with visual architectural blueprints. Developers drag and drop specific components (Frontend, Backend, Services, DevOps), define absolute constraints they cannot compromise on, and hit Generate. The AI no longer guesses the architecture—it assembles exactly what you specified.

### Key Features
- **Visual Toolbox:** Drag from categorized blocks (Frontend, Backend, Services, DevOps).
- **Strict Constraints:** Dedicated constraint blocks ensure the AI follows non-negotiable rules (e.g., "Must use existing database connection").
- **Smart File Routing:** The app automatically saves generated HTML to `index.html` and Python to `app.py` in your target repository.
- **Instant Deployment:** Click "Launch App" to instantly view the generated website in a new browser tab.

## How We Used IBM Bob
IBM Bob is the core reasoning engine. Instead of relying on a generic cloud API, we integrated **IBM Bob Shell** directly into our Node.js backend using `child_process`. 

When a user clicks "Generate Live", the app translates the visual block graph into a strict architectural prompt, passes it to Bob Shell pointing at the user's target repository context, and forces Bob to output raw, repo-ready code. This proves Bob's unique ability to act as a true development partner rather than just a chat interface.

*Proof of Bob's architectural reasoning can be found in the `bob_sessions/` folder, containing the exported Bob IDE task session reports from the development process.*

## Tech Stack
- **Frontend:** React, React Flow, Vite
- **Backend:** Node.js, Express, IBM Bob Shell (via child_process)
- **AI Engine:** IBM Bob (Code Mode)
- **Development Workflow:** GitHub Copilot, Google Antigravity, GitHub Spec-Kit

## Demo Instructions
1. Run `npm install` and `npm run dev`
2. Open `http://localhost:3000`
3. Drag a "Base HTML" block to the canvas and add details (e.g., "A simple login form").
4. Drag a "Constraint" block and add a rule (e.g., "Must use a blue background").
5. Click **Generate Live** and wait for IBM Bob to assemble the code.

*Note: The "Launch App" button serves generated files from a target directory. In a production environment, this would point to the user's active project repository. Generated code and Bob's reasoning logs are automatically saved to the `bob_sessions/` folder for review.*
