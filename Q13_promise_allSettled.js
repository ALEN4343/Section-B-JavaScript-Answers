// Q13. Promise Error Handling – Promise.allSettled()
// Run two API requests at the same time. Show the successful responses and
// identify the failed ones without stopping the whole operation.

// Helper: fetch a URL and reject if the response is not OK
function getJSON(url) {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error("HTTP " + response.status + " for " + url);
    }
    return response.json();
  });
}

const requests = [
  "https://jsonplaceholder.typicode.com/users/1",        // valid endpoint
  "https://jsonplaceholder.typicode.com/invalid-endpoint" // invalid endpoint (404)
];

Promise.allSettled(requests.map(getJSON)).then((results) => {
  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`Request ${index + 1} SUCCEEDED:`);
      console.log("  Name :", result.value.name);
      console.log("  Email:", result.value.email);
    } else {
      console.log(`Request ${index + 1} FAILED:`);
      console.log("  Reason:", result.reason.message);
    }
  });
  console.log("All requests completed (failures did not stop the operation).");
});

/*
OUTPUT (run with: node Q13_promise_allSettled.js):

Request 1 SUCCEEDED:
  Name : Leanne Graham
  Email: Sincere@april.biz
Request 2 FAILED:
  Reason: HTTP 404 for https://jsonplaceholder.typicode.com/invalid-endpoint
All requests completed (failures did not stop the operation).
*/
