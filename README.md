# VaniKisan 🌾
### A Voice-First AI Assistant for Indian Farmers

VaniKisan is an AI-powered voice assistant that helps farmers access agricultural guidance in their own language.

## Features
- Voice-based interaction
- Tamil speech recognition
- AI-powered farming guidance
- Spoken responses in Tamil
- Crop-related question support

## Target Users
Small and marginal farmers across India.

## Technology Stack
- HTML, CSS, JavaScript
- Web Speech API
- Node.js
- Google Gemini API
- Docker
- Vercel

## Run Locally Using Docker

1. Install Docker Desktop.
2. Clone this repository:
   `git clone https://github.com/ayishayasmin211-alt/My-Competition-Project.git`
3. Open the project folder in terminal.
4. Build the Docker image:
   `docker build -t vanikisan .`
5. Run the application:
   `docker run -p 3000:3000 -e GEMINI_API_KEY=your_api_key_here vanikisan`
6. Open `http://localhost:3000` in your browser.

Replace `your_api_key_here` with your own Gemini API key. Never share or upload your actual API key publicly.

## Live Demo
https://my-competition-project.vercel.app

## Project Goal
To make agricultural information more accessible through voice-based AI technology.
