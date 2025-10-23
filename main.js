// SSE Client Implementation
const statusElement = document.getElementById('status');
const messagesElement = document.getElementById('messages');
const connectBtn = document.getElementById('connectBtn');
const disconnectBtn = document.getElementById('disconnectBtn');

let eventSource = null;

function logMessage(message) {
  const timestamp = new Date().toLocaleTimeString();
  const logEntry = `[${timestamp}] ${message}\n`;
  messagesElement.textContent += logEntry;
  messagesElement.scrollTop = messagesElement.scrollHeight; // Auto-scroll to bottom
}

function updateStatus(connected) {
  if (connected) {
    statusElement.textContent = 'Connected to SSE';
    statusElement.className = 'status connected';
    connectBtn.disabled = true;
    disconnectBtn.disabled = false;
  } else {
    statusElement.textContent = 'Disconnected';
    statusElement.className = 'status disconnected';
    connectBtn.disabled = false;
    disconnectBtn.disabled = true;
  }
}

function connect() {
  if (eventSource) {
    eventSource.close();
  }

  logMessage('Connecting to SSE...');
  eventSource = new EventSource('/sse');

  // Handle incoming messages
  eventSource.onmessage = (event) => {
    logMessage(`Received: ${event.data}`);
  };

  // Handle connection opened
  eventSource.onopen = () => {
    updateStatus(true);
    logMessage('SSE connection established');
  };

  // Handle connection errors
  eventSource.onerror = (error) => {
    updateStatus(false);
    logMessage(`SSE connection error: ${error}`);
  };
}

function disconnect() {
  if (eventSource) {
    eventSource.close();
    eventSource = null;
    updateStatus(false);
    logMessage('SSE connection closed');
  }
}

// Button event listeners
connectBtn.addEventListener('click', connect);
disconnectBtn.addEventListener('click', disconnect);

// Handle page unload to close connection
window.addEventListener('beforeunload', () => {
  disconnect();
});