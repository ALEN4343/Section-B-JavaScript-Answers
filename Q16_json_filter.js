// Q16. JSON Data Manipulation
// Filter questions having marks greater than 1 and display their question text.

let quiz = [
  { "id": 1, "question": "What is AJAX?", "marks": 2 },
  { "id": 2, "question": "What is JSON?", "marks": 1 },
  { "id": 3, "question": "What is API?", "marks": 3 }
];

const filtered = quiz.filter((q) => q.marks > 1);

console.log("Questions with marks greater than 1:");
filtered.forEach((q) => console.log(q.question));

/*
OUTPUT (run with: node Q16_json_filter.js):

Questions with marks greater than 1:
What is AJAX?
What is API?
*/
