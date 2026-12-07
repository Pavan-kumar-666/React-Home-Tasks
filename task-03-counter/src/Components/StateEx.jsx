import React, { Component } from "react";
import "./StateEx.css";

export default class StateEx extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  handleIncrement = () => {
    this.setState({ count: this.state.count + 1 });
  };

  handleDecrement = () => {
    if (this.state.count > 0) {
      this.setState({ count: this.state.count - 1 });
    }
  };

  handleReset = () => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div className="counter-dashboard">

        <header className="counter-header">
          <h2>◈ COUNTER.</h2>
          <span>REACT · TASK 03</span>
        </header>

        <main className="counter-main">
          <div className="counter-card">

            <p className="counter-tag">
              STATE MANAGEMENT
            </p>

            <h1>Counter Dashboard</h1>

            <p className="counter-description">
              Small steps. Every count matters.
            </p>

            <div className="count-display">
              <p>CURRENT COUNT</p>
              <h2>{this.state.count}</h2>
            </div>

            <div className="counter-buttons">

              <button
                className="decrement-btn"
                onClick={this.handleDecrement}
                disabled={this.state.count === 0}
              >
                − Decrement
              </button>

              <button
                className="increment-btn"
                onClick={this.handleIncrement}
              >
                + Increment
              </button>

            </div>

            <button
              className="reset-btn"
              onClick={this.handleReset}
            >
              ↻ Reset Counter
            </button>

          </div>
        </main>

        <footer className="counter-footer">
          Built with React · Class Components & State
        </footer>

      </div>
    );
  }
}