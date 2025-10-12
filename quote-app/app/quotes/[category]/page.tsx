import QuotesPage from "@/app/ui/quotesPage";

function getColors(category: string) {
    switch (category) {
        case "happiness":
            // Warm yellows and golds - sunny, cheerful vibes
            return { c1: "45 95% 65%", c2: "55 90% 70%", c3: "35 85% 60%", c4: "48 92% 68%" };
        case "humor":
            // Playful oranges and corals - fun, lighthearted energy
            return { c1: "15 90% 65%", c2: "25 88% 68%", c3: "10 85% 62%", c4: "30 92% 70%" };
        case "inspirational":
            // Bright blues and cyans - uplifting, sky-like, aspirational
            return { c1: "195 90% 65%", c2: "210 88% 68%", c3: "185 85% 62%", c4: "205 92% 70%" };
        case "life":
            // Fresh greens - nature, growth, vitality
            return { c1: "140 85% 60%", c2: "155 88% 65%", c3: "130 82% 58%", c4: "145 90% 63%" };
        case "love":
            // Romantic pinks and magentas - passionate, warm
            return { c1: "340 85% 65%", c2: "330 90% 68%", c3: "350 88% 63%", c4: "325 92% 70%" };
        case "philosophy":
            // Deep purples and indigos - wisdom, contemplation, depth
            return { c1: "265 85% 65%", c2: "275 88% 68%", c3: "255 82% 62%", c4: "270 90% 66%" };
        default:
            // Default: balanced multi-color palette
            return { c1: "180 90% 60%", c2: "260 90% 65%", c3: "130 85% 60%", c4: "340 85% 65%" };
    }
}

export default async function CategoryPage({ 
    params 
}: { 
    params: Promise<{ category: string }> 
}) {
    const { category } = await params;
    
    // Capitalize first letter for display
    const displayCategory = category.charAt(0).toUpperCase() + category.slice(1);
    
    // Get colors for this category
    const colors = getColors(category);
    
    return <QuotesPage category={displayCategory} c1={colors.c1} c2={colors.c2} c3={colors.c3} c4={colors.c4} />;
}

