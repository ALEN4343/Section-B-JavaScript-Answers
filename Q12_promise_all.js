// Q12. Multiple API Requests – Promise.all()
// Fetch users and posts at the same time and display how many of each were received.

const usersUrl = "https://jsonplaceholder.typicode.com/users";
const postsUrl = "https://jsonplaceholder.typicode.com/posts";

Promise.all([fetch(usersUrl), fetch(postsUrl)])
  .then((responses) => {
    // Check every response before reading the JSON
    responses.forEach((res) => {
      if (!res.ok) throw new Error("Request failed: " + res.url);
    });
    return Promise.all(responses.map((res) => res.json()));
  })
  .then(([users, posts]) => {
    console.log("Total users received:", users.length);
    console.log("Total posts received:", posts.length);
  })
  .catch((error) => {
    console.error("Error:", error.message);
  });

/*
OUTPUT (run with: node Q12_promise_all.js):

Total users received: 10
Total posts received: 100
*/
