'use client';
import { useState } from "react";

export function addOne(count: number, history: number[], setHistory: (history: number[]) => void, setCount: (count: number) => void){
    setCount(count + 1);
    setHistory([...history, count + 1]);
}

export function subtractOne(count: number, history: number[], setHistory: (history: number[]) => void, setCount: (count: number) => void){
    if(count <= 0){
        setCount(0);
        return;
    }
    setCount(count - 1);
    setHistory([...history, count - 1]);
}

export function reset(count: number, history: number[], setHistory: (history: number[]) => void, setCount: (count: number) => void){
    setCount(0);
    if (history[history.length - 1] != 0 && history.length > 0){
        setHistory([...history, 0]);
    }
}

export function history(isHistoryOpen: boolean, setIsHistoryOpen: (isHistoryOpen: boolean) => void){
    setIsHistoryOpen(!isHistoryOpen);
}