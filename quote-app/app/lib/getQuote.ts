function getPageSize(category?: string){
    switch (category) {
        case "happiness":
            return 1168;
        case "humor":
            return 1366;
        case "inspirational":
            return 3946;
        case "life":
            return 4610;
        case "love":
            return 4632;
        case "philosophy":
            return 1529;
        default:
            return 0;
    }
}

export async function getQuote(category?: string) {
    category = category?.toLowerCase();
    const pageSize = getPageSize(category);
    const page = Math.floor(Math.random() * pageSize);
    const response = await fetch(`https://www.thequoteshub.com/api/${category ? "tags/" + category + "?page=" + page : ""}`);
    const data = await response.json();
    console.log(`https://www.thequoteshub.com/api/${category ? "tags/" + category + "?page=" + page : ""}`);
    console.log(data);
    if (category != undefined){
        console.log(data.quotes[Math.floor(Math.random() * 10)]);
        return data.quotes[Math.floor(Math.random() * 10)];
    }
    else{return data;}
}