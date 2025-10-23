<script setup>
const { data, close } = useEventSource('/api/_sse')

onMounted(() => {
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
    eventSource = new EventSource('/api/_sse');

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
      console.log("🚀 ~ connect ~ error:", error)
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
})
</script>

<template>
  <div class="container">
    <h1>Server-Sent Events Demo</h1>
    <div class="controls">
      <button id="connectBtn">Connect to SSE</button>
      <button id="disconnectBtn" class="close" disabled>Disconnect</button>
    </div>
    <div id="status" class="status disconnected">Disconnected</div>
    <div id="messages"></div>
  </div>
</template>


<style>
  body {
    font-family: Arial, sans-serif;
    margin: 20px;
    background-color: #f5f5f5;
  }
  .container {
    max-width: 800px;
    margin: 0 auto;
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }
  h1 {
    color: #333;
    text-align: center;
  }
  #messages {
    background: #f8f9fa;
    border: 1px solid #dee2e6;
    border-radius: 4px;
    padding: 15px;
    min-height: 200px;
    overflow-y: auto;
    font-family: monospace;
    white-space: pre-wrap;
  }
  .status {
    text-align: center;
    margin-bottom: 10px;
    padding: 5px;
    border-radius: 4px;
  }
  .connected {
    background-color: #d4edda;
    color: #155724;
  }
  .disconnected {
    background-color: #f8d7da;
    color: #721c24;
  }
  .controls {
    text-align: center;
    margin-bottom: 20px;
  }
  button {
    background-color: #007bff;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 16px;
    margin: 0 5px;
  }
  button:hover {
    background-color: #0056b3;
  }
  button:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
  }
  button.close {
    background-color: #dc3545;
  }
  button.close:hover {
    background-color: #c82333;
  }
</style>