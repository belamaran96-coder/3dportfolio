# Cinematic Portfolio

A futuristic, 3D portfolio website with a robot assistant powered by Google Gemini.

## 🚀 Quick Start

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Locally**:
    - **Backend** (for API proxy):
      ```bash
      npm run server
      ```
    - **Frontend** (in a new terminal):
      ```bash
      npm run dev
      ```
    - Open `http://localhost:5173`.

## 🔑 API Key Setup

Your project is configured to use the Google Gemini API.

- **Local Development**: The `.env` file has been created with your key.
- **Production (Vercel)**: You MUST add the key to Vercel environment variables (see below).

**Security Note**: Never commit your `.env` file to GitHub. It is already added to `.gitignore`.

## 📦 Deployment Guide

### 1. Push to GitHub
Initialize a git repository and push your code:
```bash
git init
git add .
git commit -m "Initial commit"
# Create a new repo on GitHub, then run:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### 2. Deploy to Vercel
1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your GitHub repository.
4.  **Important**: In the "Configure Project" screen, expand **"Environment Variables"**.
5.  Add the following variable:
    - **Key**: `GEMINI_API_KEY`
    - **Value**: `AIzaSyCgZXVN5Gy2um7UKoGoV4SucnQlju_0Hc0`
6.  Click **"Deploy"**.

## 📂 Project Structure

- `src/`: React source code.
  - `components/`: Reusable UI and 3D components (Robot, Navbar, etc.).
  - `routes/`: Page components with unique 3D scenes.
  - `context/`: Global state management.
- `server/`: Express server for local development.
- `api/`: Serverless function for Vercel (production).
- `public/`: Static assets (models, images).

## 🛠️ Customization

- **Robot Model**: Replace `public/robot.glb` with your own GLB file.
- **Content**: Edit the text in `src/routes/` files.
- **Styles**: Modify `src/styles/index.css` or `tailwind.config.cjs`.
