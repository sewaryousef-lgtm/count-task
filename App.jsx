import { useState, useEffect } from "react";
import "./App.css";
function MultiCounter() {
  const [counters, setCounters] = useState(() => {
    const saved = localStorage.getItem("counters");
    return saved ? JSON.parse(saved) : [0, 0, 0];
  });
  useEffect(() => {
    localStorage.setItem("counters", JSON.stringify(counters));
  }, [counters]);

  const updateCounter = (index, delet) => {
    setCounters((prev) =>
      prev.map((val, i) => (i === index ? val + delet : val))
    );
  };

  const incrementall = () => {
    setCounters((prev) => prev.map((l) => l + 1));
  };
  const resetall = () => {
    setCounters([0, 0, 0]);
  };
  const total = counters.reduce((sum, v) => sum + v, 0);
  const average = (total / counters.length).toFixed(1);
  return (
    <div className="App">
      <h1>Multi-Counter App</h1>
     < div className="total-average">
       <p> المجموع الكلي : {total}</p>
       <p> المتوسط : {average}</p>
     </div>
     <div className="countinar-buttonsh">
      <button className="button-increment" onClick={incrementall}>
        +1 all
      </button>
      <button className="button-reset" onClick={resetall}>
        Reset All
      </button>
     </div>
    
      <div className="countinar">
        {counters.map((count, index) => (
          <div key={index}>
            <h3>counter {index + 1}</h3>
            <p>{count}</p>
            <div className="countinar-buttons">
              <button className="button-pluse" onClick={() => updateCounter(index, 1)}>
                +
              </button>
              <button className="button-minus" onClick={() => updateCounter(index, -1)}>
                -
              </button>
              <button className="button-return" onClick={() => updateCounter(index)}>
                return
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MultiCounter;
