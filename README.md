# 🚀 TypeSpeed

A modern **Typing Speed Test Web App** built with **React + Appwrite**, featuring real-time WPM tracking, difficulty-based leaderboards, and dynamic text generation.

---

## 🌐 Live Demo

🔗 https://type-speed-zeta.vercel.app

---

## ✨ Features

* ⌨️ Real-time typing test
* ⚡ WPM & Accuracy calculation
* 🎯 Difficulty levels (Easy / Medium / Hard)
* 🏆 Leaderboard (difficulty-wise)
* 🔐 Authentication (Appwrite)
* 🎨 Multiple themes (Dark / Light / Neon)
* 📱 Fully responsive UI

---

## 🧠 Tech Stack

* **Frontend:** React (Vite)
* **Backend:** Appwrite (Auth + Database)
* **Deployment:** Vercel
* **Styling:** CSS

---

## 📂 Project Structure

```
src/
│── components/
│   ├── TypingBox.jsx
│   ├── Leaderboard.jsx
│   ├── Graph.jsx
│   ├── Login.jsx
│
│── services/
│   ├── authService.js
│   ├── leaderboardService.js
│   ├── appwrite.js
│
│── data/
│   └── textSamples.js
│
│── styles/
│   ├── index.css
│   └── login.css
│
│── App.jsx
│── main.jsx
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repo

```
git clone https://github.com/Kshitij-C-04/TypeSpeed.git
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Create `.env` file

```
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
```

### 4️⃣ Run locally

```
npm run dev
```

---

## 🔐 Appwrite Setup

* Create a project in Appwrite
* Add a **Web Platform**

  ```
  localhost
  your-vercel-domain.vercel.app
  ```
* Create a **Database + Collection**
* Add attributes:

  * `user` (string)
  * `wpm` (number)
  * `accuracy` (number)
  * `difficulty` (string)

---

## 🚀 Deployment

This project is deployed using **Vercel**:

1. Push code to GitHub
2. Import repo in Vercel
3. Add environment variables
4. Deploy

---

## 🧑‍💻 Author

**Kshitij Chaware**
GitHub: https://github.com/Kshitij-C-04
