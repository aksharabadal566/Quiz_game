# 🎯 Quiz App

> A sleek, interactive **React-based Quiz Application** that tests your knowledge with multiple-choice questions, instant feedback, and a final score summary!

---

## 📌 What is this?

A fully functional **Quiz Web App** built with React and Vite. It presents questions one by one, lets you pick an answer, shows instant correct/wrong feedback with color coding, and displays your final score at the end.

---

## ✨ Features

- 🟢 **Instant feedback** — correct answers glow green, wrong ones turn red
- 🔒 **Answer lock** — once you pick, you can't change (just like real exams!)
- ⏭️ **Next button** — moves to the next question after answering
- 📊 **Score summary** — shows `You scored X out of Y` at the end
- 🔁 **Restart anytime** — one click to reset and try again
- 📱 **Responsive design** — works on all screen sizes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Components & State Management |
| Vite | Fast dev server & build tool |
| JavaScript (ES6+) | Logic & interactivity |
| CSS | Styling & animations |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation & Run

```bash
git clone https://github.com/aksharabadal566/Quiz_game.git
cd Quiz_game
npm install
npm run dev
```

Open `http://localhost:5173` in your browser 🎉

---

## 📁 Project Structure

```
Quiz_game/
├── src/
│   ├── components/
│   │   ├── Quiz.jsx       # Main quiz logic & UI
│   │   └── Quiz.css       # Styling
│   ├── assets/
│   │   └── data.js        # Questions & answers data
│   ├── App.jsx            # Root component
│   └── main.jsx           # Entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 🎮 How It Works

```
Load Question from data[]
        ↓
User clicks an option
        ↓
Lock answer + show green (correct) / red (wrong)
        ↓
Click "Next" → move to next question
        ↓
After last question → Show Final Score
        ↓
Click "Restart" → Reset everything
```

---

## 📝 Adding Your Own Questions

Edit `src/assets/data.js`:

```javascript
export const data = [
  {
    question: "What is the capital of India?",
    option1: "Mumbai",
    option2: "New Delhi",
    option3: "Kolkata",
    option4: "Chennai",
    ans: 2   // correct option number
  },
  // add more...
];
```

---

## 🌟 What I Learned

- React `useState` for managing complex UI state
- Conditional rendering for results screen
- Dynamic CSS class application for visual feedback
- Component-based architecture with props

---

## 👤 Author

**Akshara Badal**
- GitHub: [@aksharabadal566](https://github.com/aksharabadal566)
- LinkedIn: [akshara-badal566](https://linkedin.com/in/akshara-badal566)
