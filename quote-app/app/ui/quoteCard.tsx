export default function QuoteCard({quote, author}: {quote: string, author: string}) {
    return (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {/* Top-left L-shape */}
            <div className="absolute left-[100px] top-[100px]">
                <svg width="200" height="60">
                    <rect x="0" y="0" width="200" height="4" fill="white" />
                </svg>
            </div>
            <div className="absolute left-[100px] top-[100px]">
                <svg width="4" height="200">
                    <rect x="0" y="0" width="4" height="200" fill="white"/>
                </svg>
            </div>
            
            {/* Top-right quote mark */}
            <div className="absolute right-[100px] top-[100px] flex items-center justify-center z-20">
                <p className="text-7xl font-bold text-white scale-[1.5]">{"\u201D"}</p>
            </div>
            
            {/* Quote content */}
            <div className="flex flex-col text-center items-center gap-2 pointer-events-auto max-w-[70%]">
                <p className="text-2xl font-bold text-white max-w-full">{quote}</p>
                <p className="text-lg font-bold text-white"> - {author}</p>
            </div>
            
            {/* Bottom-left quote mark */}
            <div className="absolute left-[100px] bottom-[100px] flex items-center justify-center z-20">
                <p className="text-7xl font-bold text-white scale-[1.5]">{"\u201C"}</p>
            </div>
            
            {/* Bottom-right L-shape */}
            <div className="absolute right-[100px] bottom-[100px]">
                <svg width="200" height="4">
                    <rect x="0" y="0" width="200" height="4" fill="white"/>
                </svg>
            </div>
            <div className="absolute right-[100px] bottom-[100px]">
                <svg width="4" height="200">
                    <rect x="0" y="0" width="4" height="200" fill="white"/>
                </svg>
            </div>
        </div>
    )
}