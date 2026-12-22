// Q14. Wiki API Integration
// Get the first five Wikipedia search results for "Artificial Intelligence"
// and display the page titles in the console.
// (origin=* allows the request from the browser console without CORS errors.)

const keyword = "Artificial Intelligence";
const url =
  "https://en.wikipedia.org/w/api.php?action=query&list=search" +
  "&srsearch=" + encodeURIComponent(keyword) +
  "&srlimit=5&format=json&origin=*";

fetch(url)
  .then((response) => {
    if (!response.ok) throw new Error("Request failed: " + response.status);
    return response.json();
  })
  .then((data) => {
    const results = data.query.search;
    console.log(`Top 5 Wikipedia results for "${keyword}":`);
    results.forEach((page, i) => {
      console.log(`${i + 1}. ${page.title}`);
    });
  })
  .catch((error) => console.error("Error:", error.message));

/*
OUTPUT (run with: node Q14_wikipedia_api.js, or paste in the browser console):

Top 5 Wikipedia results for "Artificial Intelligence":
1. Artificial intelligence
2. Artificial general intelligence
3. A.I. Artificial Intelligence
4. History of artificial intelligence
5. Regulation of artificial intelligence

(Results come live from Wikipedia, so the order may change slightly over time.)
*/
