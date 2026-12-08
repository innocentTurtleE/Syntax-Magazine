export async function getArticles(){
    try {
        const response = await fetch('./demoData/articles.json');

        if (!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`)
        }

        const data = await response.json();
        return data;
    }
    catch (error){
        console.error('failed to fetch articles:', error);
        return[];
    };
    
}