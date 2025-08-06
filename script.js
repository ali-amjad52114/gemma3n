// Tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // Initialize mockup functionality
    initializeMockup();
});

function initializeMockup() {
    const voiceBtn = document.getElementById('voiceBtn');
    const screenBtn = document.getElementById('screenBtn');
    const journalBtn = document.getElementById('journalBtn');
    const clearBtn = document.getElementById('clearBtn');
    const chatContainer = document.getElementById('chatContainer');
    
    let isProcessing = false;
    let chatHistory = [];
    
    // Simulate sensor data updates
    updateSensorData();
    setInterval(updateSensorData, 3000);
    
    // Voice command handler
    voiceBtn.addEventListener('click', async () => {
        if (isProcessing) return;
        
        setProcessing(true);
        updateButtonStatus('voice', 'active');
        
        // Simulate voice recording
        addChatMessage('user', '🎤 Recording voice command...');
        
        setTimeout(async () => {
            const voiceCommands = [
                "What's on my screen right now?",
                "Help me organize my tasks",
                "Summarize this content",
                "What should I do next?",
                "Create a reminder for this"
            ];
            
            const randomCommand = voiceCommands[Math.floor(Math.random() * voiceCommands.length)];
            addChatMessage('user', randomCommand);
            
            // Simulate AI processing
            setTimeout(() => {
                const responses = [
                    "I can see you're looking at a productivity app. Based on your screen content and current motion state, I suggest organizing your tasks by priority. Would you like me to help create a structured plan?",
                    "Your screen shows several open applications. Given that it's currently bright outside and you're stationary, this might be a good time to focus on deep work. I recommend closing unnecessary apps and focusing on your most important task.",
                    "I notice you're in portrait mode and relatively still. This is perfect for reading or reviewing content. Based on what I can see, you might want to take notes on the key points displayed.",
                    "Your current context suggests you're in a focused work environment. I recommend using the Pomodoro technique - work for 25 minutes, then take a 5-minute break. Shall I help you set this up?",
                    "Based on your sensor data and screen content, you seem ready for productive work. I suggest prioritizing tasks that require concentration while your environment is optimal."
                ];
                
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addChatMessage('ai', randomResponse);
                
                // Save to history
                chatHistory.push({
                    timestamp: new Date().toISOString(),
                    type: 'voice',
                    input: randomCommand,
                    response: randomResponse
                });
                
                updateButtonStatus('voice', 'inactive');
                setProcessing(false);
            }, 2000);
        }, 1500);
    });
    
    // Screen analysis handler
    screenBtn.addEventListener('click', async () => {
        if (isProcessing) return;
        
        setProcessing(true);
        updateButtonStatus('screen', 'active');
        
        addChatMessage('user', '📱 Analyzing screen content...');
        
        setTimeout(() => {
            const screenAnalysis = [
                "Screen captured and analyzed. I can see a productivity interface with multiple action buttons and sensor data.",
                "I've detected text content related to AI assistance and mobile app development.",
                "Your screen shows a technical documentation interface with code examples and implementation guides.",
                "I can see you're viewing an app mockup with various interactive elements and sensor readings."
            ];
            
            const randomAnalysis = screenAnalysis[Math.floor(Math.random() * screenAnalysis.length)];
            addChatMessage('ai', randomAnalysis);
            
            // Save to history
            chatHistory.push({
                timestamp: new Date().toISOString(),
                type: 'screen',
                input: 'Screen analysis request',
                response: randomAnalysis
            });
            
            updateButtonStatus('screen', 'inactive');
            setProcessing(false);
        }, 2000);
    });
    
    // Journal handler
    journalBtn.addEventListener('click', () => {
        if (chatHistory.length === 0) {
            addChatMessage('ai', '📚 No journal entries yet. Start by using voice commands or screen analysis!');
            return;
        }
        
        let journalSummary = `📚 Journal Summary (${chatHistory.length} entries):\n\n`;
        chatHistory.slice(-3).forEach((entry, index) => {
            const time = new Date(entry.timestamp).toLocaleTimeString();
            journalSummary += `${index + 1}. [${time}] ${entry.type.toUpperCase()}: ${entry.input.substring(0, 50)}...\n`;
        });
        
        addChatMessage('ai', journalSummary);
    });
    
    // Clear chat handler
    clearBtn.addEventListener('click', () => {
        chatContainer.innerHTML = '<div class="welcome-message"><p>👋 Chat cleared! Ready for new interactions.</p></div>';
        chatHistory = [];
    });
    
    function addChatMessage(sender, message) {
        const welcomeMsg = chatContainer.querySelector('.welcome-message');
        if (welcomeMsg) {
            welcomeMsg.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}`;
        messageDiv.textContent = message;
        
        chatContainer.appendChild(messageDiv);
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
    
    function updateButtonStatus(button, status) {
        const statusIndicator = document.getElementById(`${button}Status`);
        if (status === 'active') {
            statusIndicator.classList.add('active');
        } else {
            statusIndicator.classList.remove('active');
        }
    }
    
    function setProcessing(processing) {
        isProcessing = processing;
        voiceBtn.style.opacity = processing ? '0.6' : '1';
        screenBtn.style.opacity = processing ? '0.6' : '1';
        voiceBtn.style.pointerEvents = processing ? 'none' : 'auto';
        screenBtn.style.pointerEvents = processing ? 'none' : 'auto';
    }
}

function updateSensorData() {
    const motionStates = ['Still', 'Moving', 'Shaking'];
    const lightLevels = ['Dark', 'Dim', 'Bright'];
    const orientations = ['Portrait', 'Landscape'];
    
    document.getElementById('motion').textContent = motionStates[Math.floor(Math.random() * motionStates.length)];
    document.getElementById('light').textContent = lightLevels[Math.floor(Math.random() * lightLevels.length)];
    document.getElementById('orientation').textContent = orientations[Math.floor(Math.random() * orientations.length)];
}

function copyCode(button) {
    const codeBlock = button.closest('.code-block').querySelector('code');
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.style.background = '#48bb78';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '#667eea';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy code: ', err);
    });
}

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});