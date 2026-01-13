import { useState, useEffect } from "react";

export default function CPSChecker() {
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(5);
  const [duration, setDuration] = useState(5);
  const [running, setRunning] = useState(false);
  const [cps, setCps] = useState(0);

  useEffect(() => {
    if (!running) return;

    if (timeLeft === 0) {
      setRunning(false);
      setCps((clicks / duration).toFixed(2));
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, running]);

  const handleClick = () => {
    if (!running) {
      setRunning(true);
      setClicks(1);
      setTimeLeft(duration);
      setCps(0);
    } else {
      setClicks((prev) => prev + 1);
    }
  };

  const reset = () => {
    setClicks(0);
    setTimeLeft(duration);
    setRunning(false);
    setCps(0);
  };

  return (
    <div className="container">
  {/* ICONO ARRIBA */}
  <img
    className="cps-icon"
    src="https://www.clipartmax.com/png/full/51-510816_mouse-pointer-animated-effects-app-icon-cool-mouse-pointer-png.png"
    alt="CPS Icon"
  />

  <h1>CPS CHECKER</h1>

  {/* SELECTOR DE TIEMPO */}
  <div className="time-selector">
    <label>Tiempo:</label>
    <select
      value={duration}
      disabled={running}
      onChange={(e) => {
        const value = Number(e.target.value);
        setDuration(value);
        setTimeLeft(value);
      }}
    >
      <option value={5}>5s</option>
      <option value={10}>10s</option>
      <option value={15}>15s</option>
      <option value={30}>30s</option>
    </select>
  </div>

  <div className="stats">
    <p>Clicks<span>{clicks}</span></p>
    <p>Time<span>{timeLeft}s</span></p>
    <p>CPS<span>{cps}</span></p>
  </div>

  <button
    className="click-btn"
    onClick={handleClick}
    disabled={timeLeft === 0}
  >
    Click Here
  </button>

  <button className="reset-btn" onClick={reset}>
    Reset
  </button>
</div>

  );
}
