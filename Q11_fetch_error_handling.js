// Q11. Fetch API – Error Handling
// Fetch user information, check response.ok, throw an error on failure,
// otherwise display the JSON data.

const url = "https://jsonplaceholder.typicode.com/users";

fetch(url)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Request failed with status " + response.status);
    }
    return response.json();
  })
  .then((data) => {
    console.log("User data received:");
    console.log(data);
  })
  .catch((error) => {
    console.error("Error:", error.message);
  });

/*
OUTPUT (run with: node Q11_fetch_error_handling.js, or paste in the browser console):

User data received:
[
  {
    id: 1,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz',
    address: {
      street: 'Kulas Light',
      suite: 'Apt. 556',
      city: 'Gwenborough',
      zipcode: '92998-3874',
      geo: [Object]
    },
    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',
    company: {
      name: 'Romaguera-Crona',
      catchPhrase: 'Multi-layered client-server neural-net',
      bs: 'harness real-time e-markets'
    }
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shanna@melissa.tv',
    ...
  },
  ... (10 users in total, id 1 to 10)
]

If the request fails (e.g. wrong URL giving 404), the output is:
Error: Request failed with status 404
*/
