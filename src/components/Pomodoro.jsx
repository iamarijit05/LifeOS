
import { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Coffee, Brain } from "lucide-react";

function Pomodoro() {
  const [mode, setMode] = useState("focus");
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  const duration = mode === "focus" ? 25 * 60 : 5 * 60;

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          setIsRunning(false);

          if (mode === "focus") {
            setSessions(count => count + 1);
          }

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, mode]);

  function changeMode(newMode) {
    setIsRunning(false);
    setMode(newMode);
    setSeconds(newMode === "focus" ? 25 * 60 : 5 * 60);
  }

  function resetTimer() {
    setIsRunning(false);
    setSeconds(duration);
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedTime =
    `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

  const progress = ((duration - seconds) / duration) * 100;

  return (
    <div className="pomodoro-card">

      <div className="pomodoro-header">
        <div>
          <h2>Focus Timer</h2>
          <p>Stay focused. Get things done.</p>
        </div>

        <span className="session-count">
          {sessions} Sessions
        </span>
      </div>

      <div className="timer-modes">
        <button
          className={mode === "focus" ? "selected" : ""}
          onClick={() => changeMode("focus")}
        >
          <Brain size={16} />
          Focus
        </button>

        <button
          className={mode === "break" ? "selected" : ""}
          onClick={() => changeMode("break")}
        >
          <Coffee size={16} />
          Break
        </button>
      </div>

      <div className="timer-display">

        <div className="timer-circle">
          <svg viewBox="0 0 200 200">
            <circle
              className="timer-track"
              cx="100"
              cy="100"
              r="85"
            />

            <circle
              className="timer-progress"
              cx="100"
              cy="100"
              r="85"
              style={{
                strokeDasharray: 534,
                strokeDashoffset: 534 - (534 * progress) / 100
              }}
            />
          </svg>

          <div className="timer-text">
            <h1>{formattedTime}</h1>
            <span>{mode === "focus" ? "FOCUS TIME" : "BREAK TIME"}</span>
          </div>
        </div>

      </div>

      <div className="timer-controls">

        <button onClick={resetTimer} className="reset-btn">
          <RotateCcw size={18} />
        </button>

        <button
          onClick={() => setIsRunning(!isRunning)}
          className="start-btn"
        >
          {isRunning ? <Pause size={20} /> : <Play size={20} />}
          {isRunning ? "Pause" : "Start"}
        </button>

      </div>

    </div>
  );
}

export default Pomodoro;
