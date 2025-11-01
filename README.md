# 👗 Virtual Stylist — AI Outfit Generator

> “I don’t know what to wear with this.” — solved by AI.

---

## 🧠 Overview
**Virtual Stylist** is an AI-powered fashion assistant that helps you decide what to wear with any clothing item you own.  
Simply upload a photo of a specific item (like a patterned skirt or bright jacket), and the app analyzes its **color palette**, **style**, and **texture** to generate **three complete outfit ideas**:

1. 👖 Casual  
2. 💼 Business  
3. 🌃 Night Out  

Each outfit is visualized as a **flat-lay style image**, so you can instantly see how all the pieces work together.

---

## 🛠️ Tools Used
- **AI Studio App** — used to design, prompt, and build the app interface and logic.  
- **AI model integration** — for color analysis, style classification, and outfit visualization.  

---

## 💬 Prompt Used to Build This App
*(This prompt was used inside AI Studio to generate the base version of the app.)*

> Build a "Virtual Stylist" app that solves the "I don't know what to wear with this" problem.  
> Let me upload a photo of one specific item (e.g., a difficult-to-match patterned skirt).  
> The AI should analyze its color palette and style, then generate 3 complete, distinct outfit options (Casual, Business, Night Out) featuring that item.  
> It should visualize these as clean "flat-lay" style images so I can see exactly how the pieces work together.

---

## ✨ Key Features
- 🧾 Upload your clothing photo  
- 🎨 Automatic color and style analysis  
- 👚 AI-generated outfit suggestions for different occasions  
- 🖼️ Visual flat-lay outfit previews  

---

## 🚀 How It Works
1. **Upload**: You upload an image of your clothing item.  
2. **Analyze**: The AI identifies its dominant colors, textures, and style cues.  
3. **Generate**: The app produces three outfit ideas tailored around that piece.  
4. **Visualize**: Each outfit is rendered in a clean flat-lay format.

---

## 📜 License
This project is part of the **Random Projects Built with AI** collection.  
Licensed under the **MIT License** — feel free to use and modify with credit.  

> © 2025 [Your Name]

---

## 💡 Notes
This app concept was created fully using **AI tools**, demonstrating how creative ideas can come to life through intelligent automation.

---

🧥 *AI meets fashion — because even machines can have style.*

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1w6AQf7C1zSQPryE_koHIo8SoSy7Ao-1W

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
