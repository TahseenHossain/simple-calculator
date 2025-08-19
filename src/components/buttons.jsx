import React from "react";

export default function Buttons({
  handleNumberClick,
  handleOperatorClick,
  handleClear,
}) {
  const numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const operators = ["+", "-", "x", "/", "="];
  return (
    <div>
      <div className='max-w-md mx-auto flex flex-col justify-center my-8 md:my-12'>
        <div className='grid grid-cols-5 justify-around gap-x-10 gap-y-6'>
          {numbers.map((number) => (
            <button
              key={number}
              onClick={() => handleNumberClick(number)}
              className='border-orange-500 text-2xl md:text-3xl lg:text-5xl font-semibold text-center items-center border-2 rounded-xl px-2.5 py-1'
            >
              {number}
            </button>
          ))}
        </div>
        <div className='mx-auto flex flex-col justify-center my-8 md:my-12'>
          <div className='grid grid-cols-5 justify-around gap-x-10 gap-y-6'>
            {operators.map((operator) => (
              <button
                key={operator}
                onClick={() => handleOperatorClick(operator)}
                className='flex justify-center items-center bg-orange-500 border-2 border-orange-500
                           text-2xl md:text-3xl lg:text-5xl font-semibold 
                           text-white rounded-xl px-2.5 pb-2 pt-0.5'
              >
                {operator}
              </button>
            ))}
          </div>
        </div>
        <div className='mx-auto flex flex-col justify-center items-center'>
          <button
            onClick={handleClear}
            className='flex justify-center items-center bg-orange-500 
                           text-2xl md:text-3xl lg:text-5xl font-semibold 
                           text-white rounded-xl px-4 py-2 max-w-fit'
          >
            Clean
          </button>
        </div>
      </div>
    </div>
  );
}
