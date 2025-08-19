import React from "react";

export default function CalculatorFormula({ input, output }) {
  return (
    <div>
      <h1 className='orange-500 text-sm mt-5 text-orange-500 font-semibold'>
        Input
      </h1>
      <div className='w-sm lg:w-md h-16 border-2 border-orange-500 rounded-xl flex items-center px-3 text-3xl font-semibold'>
        {input || ""}
      </div>
      <h1 className='orange-500 text-sm  mt-5 text-orange-500 font-semibold'>
        Output
      </h1>
      <div className='w-sm lg:w-md h-16 border-2 border-orange-500 rounded-xl flex items-center px-3 text-3xl font-semibold'>
        {output || ""}
      </div>
    </div>
  );
}
