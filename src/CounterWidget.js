// src/CounterWidget.js
import React, { useState } from 'react';

function CounterWidget() {
  // Your state and logic will go here
 const [count, setCount] = useState(0)

 function decrementCount(){
    if (count>0){
         setCount(prevCount => prevCount - 1)
    }   
 }

 function incrementCount(){
    setCount(prevCount => prevCount + 1);
 }

 function reset(){
 setCount(0);
 }


  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">დინამიური მრიცხველი</h3>
      <button onClick={decrementCount}>-</button>
      <span>{count}</span>
      <button onClick={incrementCount}>+</button>
      <button onClick={reset}> reset </button>
    </div>
  );
}

export default CounterWidget;


