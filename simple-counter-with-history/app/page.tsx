'use client';
import { addOne, subtractOne, reset, history as History } from "./buttons";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

    return(
      <>
        {isHistoryOpen && <aside className = "fixed overflow-y-auto right-0 top-0 bg-gray-100 h-full w-1/4">
          <div className = "flex flex-col items-center">
            <h1 className = "text-2xl font-bold text-align:center mt-20">History</h1>
            <ul className = "mt-5 space-y-2">
              {history.map((item, index) => (
                <li key={index} className = "text-lg text-align:center">{item}</li>
              ))}
            </ul>
          </div>
        </aside>}
        <main className = {isHistoryOpen ? "w-3/4" : "w-full"}>
          <div className = "flex flex-col justify-center items-center h-screen space-y-20">
            <div className = "relative"> 
              <div className = "circle scale-200"></div>
              <div className = "absolute inset-0 flex items-center justify-center text-white text-4xl font-bold"> {count} </div> 
            </div>
            {/* Buttons */}
              <div className = "grid grid-cols-4 gap-4">
                <button className = "button" onClick = {() => addOne(count, history, setHistory, setCount)}> + </button>
                <button className = "button" onClick = {() => subtractOne(count, history, setHistory, setCount)}> - </button>
                <button className = "button" onClick = {() => reset(count, history, setHistory, setCount)}> Reset </button>
                <button className = "button" onClick = {() => History(isHistoryOpen, setIsHistoryOpen)}> History </button>
              </div>
          </div>  
        </main>
      </>
    );
}