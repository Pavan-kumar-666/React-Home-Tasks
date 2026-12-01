import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";


let d = new Date();
// console.log(d);
// console.log(d.toString());
// console.log(d.toDateString());
// console.log(d.toTimeString());
// console.log(d.toISOString());
// console.log(d.toLocaleDateString());
// console.log(
//     d.toLocaleDateString("en-IN")
// );
// console.log(
//     d.toLocaleDateString("en-IN", {
//         day: "numeric",
//         month: "numeric",
//         year: "numeric"
//     })
// );
// console.log(
//     d.toLocaleDateString("en-IN", {
//         weekday: "long",
//         day: "numeric",
//         month: "long",
//         year: "numeric"
//     })
// );

// console.log(d.toLocaleTimeString());
// console.log(
//     d.toLocaleTimeString("en-IN", {
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: true
//     })
// );
// console.log(
//     d.toLocaleTimeString("en-IN", {
//         hour: "2-digit",
//         minute: "2-digit",
//         second: "2-digit",
//         hour12: true
//     })
// );

// d.setHours(14);
let hours = d.getHours();


let greet = "";
let message = "";
let emoji = "";

let headingObj = {};
let cardObj = {};


if (hours >= 5 && hours < 12) {
    greet = "Good Morning!";
    message = "Start your day with a fresh mind and positive energy.";
    emoji = "🌅";

    headingObj = {
        color: "#f59e0b"
    };

    cardObj = {
        backgroundColor: "#fff7ed",
        border: "1px solid #fed7aa",
        color: "#475569"
    };
}
else if (hours >= 12 && hours < 17) {
    greet = "Good Afternoon!";
    message = "Keep going! Your hard work will bring great results.";
    emoji = "☀️";

    headingObj = {
        color: "#059669"
    };

    cardObj = {
        backgroundColor: "#ecfdf5",
        border: "1px solid #a7f3d0",
        color: "#475569"
    };
}
else {
    greet = "Good Evening!";
    message = "Relax, recharge and be proud of what you achieved today.";
    emoji = "🌙";

    headingObj = {
        color: "#a78bfa"
    };

    cardObj = {
        backgroundColor: "#2e2454",
        border: "1px solid #6d5b9b",
        color: "#f3f0ff"
        
    };
}


let currentDate = d.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

let currentTime = d.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
});


ReactDOM.createRoot(document.getElementById("root")).render(
    <div className="dashboard">

        <header className="header">
            <h2>My Dashboard</h2>
            <span>React CSS Task 1</span>
        </header>

        <main className="main-content">

            <div className="greeting-card" style={cardObj}>

                <div className="emoji">{emoji}</div>

                <h1 style={headingObj}>{greet}</h1>

                <p className="message">{message}</p>

                <div className="date-time">
                    <div className="info-box">
                        <span>📅 Current Date</span>
                        <h3>{currentDate}</h3>
                    </div>

                    <div className="info-box">
                        <span>⏰ Current Time</span>
                        <h3>{currentTime}</h3>
                    </div>
                </div>

                <p className="footer-message">
                    Make today count. Every moment is an opportunity!
                </p>

            </div>

        </main>

        <footer className="footer">
            Designed with ❤️ using React
        </footer>

    </div>
);

