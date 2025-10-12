"use client";
import AuroraBackground from "./auroraBackground";
import QuoteCard from "./quoteCard";
import QuoteCardSkeleton from "./quoteCardSkeleton";
import { getQuote } from "../lib/getQuote";
import { useEffect, useState } from "react";

export default function QuotesPage({ category, c1, c2, c3, c4 }: { category?: string, c1?: string, c2?: string, c3?: string, c4?: string }) {
    const [quote, setQuote] = useState<any>(null);

    async function fetchQuote(category?: string){
        const quoteData = await getQuote(category);
        setQuote(quoteData);
    }

    useEffect(()=>{
        fetchQuote(category);
    }, [category]);
    
    return (
        <>
            <div className="flex items-center justify-center flex-1 relative">
                <AuroraBackground c1={c1 || "180 90% 60%"} c2={c2 || "260 90% 65%"} c3={c3 || "130 85% 60%"} c4={c4 || "340 85% 65%"} />
                {/*Reload Quotes*/}
                <button 
                    onClick={() => {fetchQuote(category)}} 
                    className="absolute top-6 right-6 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-110 active:scale-95 group"
                    aria-label="Reload quote"
                > 
                    <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="text-white group-hover:rotate-180 transition-transform duration-500"
                    >
                        <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
                    </svg>
                </button>
                {quote && (
                    <QuoteCard quote={quote.text || quote.quote || "Loading quote..."} author={quote.author || "Unknown"} />
                )} {!quote && (
                    <QuoteCardSkeleton />
                )}
            </div>
        </>
    );
}