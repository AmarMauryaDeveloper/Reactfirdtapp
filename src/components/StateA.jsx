import React, { useState } from "react";

const StateA = () => {
  const [Count, setCount] = useState(1);
  const increment = () => {
    setCount(Count + 1);
  };
  const decrement = () => {
    setCount(Count - 1);
  };
  const reset =()=>{
    setCount(0)
  }
  return (
  <div>
    
      <div className="w-40 m-10 p-5 bg-amber-300 py-4">count {Count} </div>
     <div className="py-4 px-10"> <button
        onClick={increment}
        className="bg-green-400 py-2 p-4 text-2xl text-white"
      >
        increment +
      </button></div>
      <div className="py-4 px-10">
        <button
          onClick={decrement}
          className="bg-red-300  py-2 text-2xl text-white"
        >
          increment -
        </button>
      </div>{" "}
       <div className="py-4 px-10">
        <button
          onClick={reset}
          className="bg-red-300  py-2 text-2xl text-white"
        >
          reset
        </button>
      </div>{" "}
    </div>
  );
};

export default StateA;
