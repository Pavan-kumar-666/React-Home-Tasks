# Dynamic Greeting Dashboard 🌅☀️🌙

![Dashboard Preview](./public/Preview.png)

A responsive React and CSS dashboard that reads the user's local system clock and dynamically updates its greeting, motivational message, icon, and card color theme throughout the day.

---

## ✨ Features

- **Time-Aware Greetings:** Automatically switches between Morning, Afternoon, and Evening/Night modes using JavaScript `Date` methods and `if-else` logic.
- **Dynamic Inline Styling:** Applies theme-specific background colors, typography contrast, and divider shades dynamically via React `style={}` objects.
- **Live Date & Time Formatting:** Displays the current date (`DD / MM / YYYY`) and time (`HH : MM`) without hardcoded values.
- **Interactive & Responsive UI:** Styled with external CSS featuring a full-viewport gradient backdrop, card elevation hover transitions, button micro-interactions, and mobile breakpoints.

---

## 🎨 Time-of-Day Themes

| Time Period | Active Hours | Greeting | Card Theme |
| :--- | :--- | :--- | :--- |
| 🌅 **Morning** | 5:00 AM – 11:59 AM | `Good Morning!` | Soft Peach (`#fae3dc`) with Dark Navy text |
| ☀️ **Afternoon** | 12:00 PM – 4:59 PM | `Good Afternoon!` | Mint Aqua (`#cbf5e7`) with Dark Navy text |
| 🌙 **Evening / Night** | 5:00 PM – 4:59 AM | `Good Night!` | Midnight Navy (`#141c2f`) with Crisp White text |

---

## 🛠️ Tech Stack

- **React 19** (`react`, `react-dom/client`)
- **JavaScript (ES6+)** (`Date` API, template literals, conditional logic)
- **CSS3** (Flexbox, linear gradients, transitions, media queries, Google Fonts – *Plus Jakarta Sans*)

---

## 📂 Project Structure

```text
Task-01-Dynamic-Greeting/
├── public/
│   ├── index.html        # Root HTML template
│   └── Preview.png       # Dashboard UI screenshot
├── src/
│   ├── index.css         # Global resets, layout, hover effects & responsive styles
│   └── index.js          # ReactDOM root render, Date logic & dynamic style objects
├── package.json          # Project dependencies and scripts
├── package-lock.json     # Dependency lockfile
└── README.md             # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Pavan-kumar-666/React-Home-Tasks.git](https://github.com/Pavan-kumar-666/React-Home-Tasks.git)
   cd React-Home-Tasks/Task-01-Dynamic-Greeting
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the dashboard.

---

## 📚 Key Concepts Practiced

- Mounting components with `ReactDOM.createRoot`
- Embedding dynamic JavaScript variables inside JSX expressions (`{}`)
- Driving conditional UI states with `if-else` statements
- Combining dynamic inline styles (`style={}`) with external stylesheets (`index.css`)
- Building responsive layouts and smooth CSS hover transitions

---

## 👤 Author

**Animela Pavan Kumar**  
- LinkedIn: [linkedin.com/in/pavankumaranimela](https://www.linkedin.com/in/pavankumaranimela)  
- GitHub: [github.com/Pavan-kumar-666](https://github.com/Pavan-kumar-666)