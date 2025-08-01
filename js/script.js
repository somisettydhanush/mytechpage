function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

// AI Chatbot
const chatDisplay = document.getElementById('chat-display');
const userInput = document.getElementById('user-chat-input');

function talkToBot() {
  const userMessage = userInput.value.trim();
  if (!userMessage) return;

  chatDisplay.innerHTML += `<p><strong>You:</strong> ${userMessage}</p>`;

  let botMessage = "Sorry, I don't understand.";
  if (userMessage.toLowerCase() === "hello") botMessage = "Hello! How can I help you?";
  else if (userMessage.toLowerCase() === "what is ai?") botMessage = "AI stands for Artificial Intelligence.";

  setTimeout(() => {
    chatDisplay.innerHTML += `<p style="color: var(--primary);"><strong>Bot:</strong> ${botMessage}</p>`;
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
  }, 400);

  userInput.value = "";
}

// Password Checker
const passwordField = document.getElementById('password-field');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');
const passwordResult = document.getElementById('password-result');

passwordField.addEventListener('input', () => {
  const pw = passwordField.value;
  let strength = 0;

  if (pw.length > 5) strength += 20;
  if (pw.length > 8) strength += 30;
  if (/[A-Z]/.test(pw)) strength += 20;
  if (/[0-9]/.test(pw)) strength += 20;
  if (/[^A-Za-z0-9]/.test(pw)) strength += 10;

  strengthBar.value = strength;

  if (strength < 40) {
    strengthText.textContent = "Weak";
    strengthText.style.color = "var(--danger)";
  } else if (strength < 70) {
    strengthText.textContent = "Medium";
    strengthText.style.color = "orange";
  } else {
    strengthText.textContent = "Strong";
    strengthText.style.color = "var(--success)";
  }
});

function checkPassword() {
  const pw = passwordField.value;
  if (pw.length > 8) {
    passwordResult.textContent = "Good! Your password is long enough.";
    passwordResult.style.color = "var(--success)";
  } else {
    passwordResult.textContent = "Too short! Use more than 8 characters.";
    passwordResult.style.color = "var(--danger)";
  }
}

// Sentiment Analyzer
const mlInput = document.getElementById('ml-input');
const mlResult = document.getElementById('ml-result');
const mlBar = document.getElementById('ml-bar');

function analyzeSentiment() {
  const text = mlInput.value.toLowerCase();
  const positiveWords = ["good", "great", "awesome", "happy", "love", "excellent", "fantastic", "amazing", "like", "enjoy"];
  const negativeWords = ["bad", "terrible", "hate", "sad", "awful", "worst", "horrible", "dislike", "angry", "poor"];

  let positives = 0;
  let negatives = 0;

  positiveWords.forEach(word => { if (text.includes(word)) positives++; });
  negativeWords.forEach(word => { if (text.includes(word)) negatives++; });

  let sentiment = "Neutral 😐";
  let color = "var(--neutral)";
  let percent = 50;

  if (positives > negatives) {
    sentiment = "Positive 😊";
    color = "var(--success)";
    percent = 80;
  } else if (negatives > positives) {
    sentiment = "Negative 😞";
    color = "var(--danger)";
    percent = 30;
  }

  mlBar.value = percent;
  mlResult.textContent = `Sentiment: ${sentiment}`;
  mlResult.style.color = color;

  mlInput.value = "";
}
