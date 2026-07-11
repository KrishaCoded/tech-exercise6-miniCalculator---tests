import { useState } from 'react';
import { evaluate } from './calculatorUtils';
import './App.css';

function App() {
  //setup state tracker 
  const [display, setDisplay] = useState<string>("0");
  const [prev, setPrev] = useState<string>("");
  const [op, setOp] = useState<string | null>(null);

  //when a number button is clicked
  const appendNum = (num: string) => {
    if (display == "0") {
      setDisplay(num); //replace intial 0 w/ num clicked
    } else {
      setDisplay(prev => prev + num); //Add new digit to end
    }
  };

// updated to handle multiple chained operations seamlessly
  const chooseOperation = (chosenOp: string) => {
    // If the user already typed a previous number and an operator, calculate the running total first before moving to next symbol
    if (prev && op) {
      const runningTotal = evaluate(prev, display, op);
      setPrev(runningTotal);
    } else {
      // Otherwise, just save the current display value to memory
      setPrev(display);
    }

    setOp(chosenOp);  // Remember the new operator symbol
    setDisplay("0");  // Clear the screen for the next input number
  };

  //when = is clicked
  const calculateResult = () => {
    if (!op || !prev) return;
    setDisplay(evaluate(prev, display, op));  //do math & show
    setPrev("");
    setOp(null);
  };

  //When C (clear) is clicked
  const clearDisplay = () => {
    setDisplay ("0");
    setPrev("");
    setOp(null);
  };

  return (
    <div className='calculator-container'>
      <h2>Automated Testing Calculator</h2>
      <div className="calculator">
        {/* screen display box */}
        <div id="display" className="display">{display}</div>
        
        {/* Button Grid with IDs for tests */}
        <div className="buttons">
          <button id="btn-clear" onClick={clearDisplay} className="btn-clear">C</button>
          <button id="btn-div" onClick={() => chooseOperation('/')} className="btn-op">÷</button>

          <button id="btn-7" onClick={() => appendNum('7')}>7</button>
          <button id="btn-8" onClick={() => appendNum('8')}>8</button>
          <button id="btn-9" onClick={() => appendNum('9')}>9</button>
          <button id="btn-mult" onClick={() => chooseOperation('*')} className="btn-op">x</button>

          <button id="btn-4" onClick={() => appendNum('4')}>4</button>
          <button id="btn-5" onClick={() => appendNum('5')}>5</button>
          <button id="btn-6" onClick={() => appendNum('6')}>6</button>
          <button id="btn-sub" onClick={() => chooseOperation('-')} className="btn-op">-</button>

          <button id="btn-1" onClick={() => appendNum('1')}>1</button>
          <button id="btn-2" onClick={() => appendNum('2')}>2</button>
          <button id="btn-3" onClick={() => appendNum('3')}>3</button>
          <button id="btn-add" onClick={() => chooseOperation('+')} className="btn-op">+</button>

          <button id="btn-0" onClick={() => appendNum('0')} className="btn-zero">0</button>
          <button id="btn-equal" onClick={calculateResult} className="btn-equal">=</button>  
        </div>
      </div>
    </div>
  );
}

export default App;