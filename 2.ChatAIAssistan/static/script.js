const chatContainer = document.getElementById("chatContainer");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Send message on button click
sendBtn.addEventListener("click", sendMessage);

// Send message on Enter key
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

async function sendMessage() {
  const message = userInput.value.trim();

  if (!message) return;

  // Add user message to chat
  addMessage(message, "user");
  userInput.value = "";

  // Disable send button and show loading
  sendBtn.disabled = true;
  showLoadingIndicator();

  try {
    // Send request to backend
    const response = await fetch(
      `/chat?prompt=${encodeURIComponent(message)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    // Remove loading indicator
    removeLoadingIndicator();

    // Add AI response to chat
    if (data.response) {
      addMessage(data.response, "bot");
    } else {
      addMessage("Sorry, I could not get a response. Please try again.", "bot");
    }
  } catch (error) {
    console.error("Error:", error);
    removeLoadingIndicator();
    addMessage(`Error: ${error.message}`, "bot");
  } finally {
    sendBtn.disabled = false;
    userInput.focus();
  }
}

function addMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender}-message`;

  const contentDiv = document.createElement("div");
  contentDiv.className = "message-content";
  contentDiv.textContent = text;

  messageDiv.appendChild(contentDiv);
  chatContainer.appendChild(messageDiv);

  // Auto-scroll to bottom
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showLoadingIndicator() {
  const messageDiv = document.createElement("div");
  messageDiv.className = "message bot-message";
  messageDiv.id = "loading-indicator";

  const loadingDiv = document.createElement("div");
  loadingDiv.className = "loading";

  for (let i = 0; i < 3; i++) {
    const dot = document.createElement("div");
    dot.className = "loading-dot";
    loadingDiv.appendChild(dot);
  }

  messageDiv.appendChild(loadingDiv);
  chatContainer.appendChild(messageDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function removeLoadingIndicator() {
  const loadingIndicator = document.getElementById("loading-indicator");
  if (loadingIndicator) {
    loadingIndicator.remove();
  }
}

// Focus on input when page loads
window.addEventListener("load", () => {
  userInput.focus();
});
