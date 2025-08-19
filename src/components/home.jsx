import React, { useState } from "react";
import Buttons from "./buttons";
import CalculatorFormula from "./calculatorFormula";
export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  //input number
  const handleNumberClick = (number) => {
    setInput((prev) => prev + number);
  };

  //operator
  const handleOperatorClick = (operator) => {
    if (operator === "=") {
      try {
        if (!input) return;

        if (!/[+\-x/]/.test(input)) {
          setOutput(input);
          return;
        }

        const expression = input.replace(/x/g, "*");

        const result = eval(expression);
        setOutput(result);
      } catch (error) {
        console.log(error);
        setOutput("Error");
      }
    } else {
      if (/[+\-x/]$/.test(input)) return;
      setInput((prev) => prev + operator);
    }
  };

  //clear
  const handleClear = () => {
    setInput("");
    setOutput("");
  };

  return (
    <div className='mx-auto max-w-5xl flex flex-col justify-center items-center my-10 md:my-12 lg:my-16'>
      <h1 className='text-3xl md:text-5xl lg:text-7xl font-bold text-center text-orange-500'>
        Simple Calculator
      </h1>
      <CalculatorFormula input={input} output={output} />
      <Buttons
        handleNumberClick={handleNumberClick}
        handleOperatorClick={handleOperatorClick}
        handleClear={handleClear}
      />
    </div>
  );
}
