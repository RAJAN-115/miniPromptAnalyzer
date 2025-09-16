// 1. Get references to our HTML elements
const promptTextarea = document.getElementById('promptInput');
const analyzeButton = document.getElementById('analyzeBtn');
const wordCountSpan = document.getElementById('wordCountResult');

// 2. Add an event listener to the button
analyzeButton.addEventListener('click', () => {
  // This line will cause an error because userPrompt is in the TDZ

  // 3. Get the text from the textarea
  const userPrompt = promptTextarea.value;

  // 4. Perform the analysis
  let words = userPrompt.split(' ');
  let wordCount = words.length;

  // 5. Display the results
  wordCountSpan.textContent = wordCount;
});
