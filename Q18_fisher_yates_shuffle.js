// Q18. Advanced Randomization – Fisher-Yates Shuffle
// Randomly rearrange the quiz question array IN PLACE (no new array is created).

let questions = [
  "What is AJAX?",
  "What is JSON?",
  "What is API?",
  "What is DOM?",
  "What is a Promise?"
];

function fisherYatesShuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // random index 0..i
    [arr[i], arr[j]] = [arr[j], arr[i]];           // swap in place
  }
  return arr; // same array reference
}

console.log("Before shuffle:", questions);
const result = fisherYatesShuffle(questions);
console.log("After shuffle :", questions);
console.log("Same array (no new array created)?", result === questions);

/*
OUTPUT (run with: node Q18_fisher_yates_shuffle.js) - the order is random, so it differs each run:

Before shuffle: [
  'What is AJAX?',
  'What is JSON?',
  'What is API?',
  'What is DOM?',
  'What is a Promise?'
]
After shuffle : [
  'What is AJAX?',
  'What is API?',
  'What is DOM?',
  'What is JSON?',
  'What is a Promise?'
]
Same array (no new array created)? true
*/
