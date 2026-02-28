// --- Navigation & Role Management ---
function navTo(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    // Show target view
    const target = document.getElementById(viewId);
    if(target) target.classList.add('active');
    
    // Scroll top
    document.getElementById('mainContent').scrollTop = 0;
}

function switchRole(role, tabElement) {
    // Update active tab styling
    document.querySelectorAll('.role-tab').forEach(t => t.classList.remove('active'));
    tabElement.classList.add('active');

    // Update Header Badge
    const badge = document.getElementById('currentRoleBadge');
    
    if(role === 'public') {
        badge.innerText = 'Public User';
        navTo('view-home');
    } else if (role === 'worker') {
        badge.innerText = 'Sanitation Worker (W-704)';
        navTo('view-worker-portal');
    } else if (role === 'admin') {
        badge.innerText = 'Municipal Officer';
        navTo('view-admin-dashboard');
    } else if (role === 'vendor') {
        badge.innerText = 'Meat/Fish Vendor';
        navTo('view-vendor-portal');
    }
}

// --- Utilities & Mock Functions ---
function showToast(message) {
    const toast = document.getElementById('toastMessage');
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function previewFile(input, textId) {
    if (input.files && input.files[0]) {
        document.getElementById(textId).innerText = "File Selected: " + input.files[0].name;
    }
}

function captureGPS() {
    const btnText = document.getElementById('gpsStatusText');
    btnText.innerText = "Locating...";
    
    // Simulate GPS Delay
    setTimeout(() => {
        btnText.innerText = "Location Captured: 9.9252° N, 78.1198° E";
        showToast("GPS Location attached successfully!");
    }, 1200);
}

function updateTruckInfo(area) {
    showToast(`Tracking active in ${area}`);
    document.getElementById('eta').innerText = Math.floor(Math.random() * 15 + 5) + " mins";
}

// --- Form Submissions (Simulated Firebase DB writes) ---
function submitGarbageReport(e) {
    e.preventDefault();
    const area = document.getElementById('reportArea').value;
    showToast(`✅ Your complaint for ${area} has been submitted successfully.`);
    setTimeout(() => navTo('view-home'), 2000);
}

function submitWorkerRating(e) {
    e.preventDefault();
    const workerId = document.getElementById('rateWorkerId').value;
    const ptsMap = { '5': 50, '4': 40, '3': 30, '2': 20, '1': 10 };
    const stars = document.getElementById('rateStars').value;
    const pts = ptsMap[stars];
    
    showToast(`🌟 Successfully gave ${pts} points to Worker ${workerId}!`);
    setTimeout(() => navTo('view-home'), 2000);
}

function submitMedicalClaim(e) {
    e.preventDefault();
    const amt = document.getElementById('claimAmount').value;
    showToast(`📩 Medical Claim for ₹${amt} submitted and is Pending Approval.`);
    setTimeout(() => navTo('view-worker-portal'), 2500);
}

function submitVendorBooking(e) {
    e.preventDefault();
    const qty = document.getElementById('vendorQty').value;
    const time = document.getElementById('vendorTime').value;
    showToast(`🚛 ${qty}kg Pickup Scheduled Successfully for ${time}!`);
    setTimeout(() => navTo('view-home'), 2500); // Home for vendor just maps back for demo
}

// --- AI Integrations (Simulated) ---
const mockWasteTypes = [
    { type: 'Plastic Waste', suggest: 'Please segregate into the BLUE bin for recycling.', color: '#3498db' },
    { type: 'Organic Waste', suggest: 'Please segregate into the GREEN bin for composting.', color: '#2ecc71' },
    { type: 'E-Waste', suggest: 'Please drop this off at the Madurai e-waste collection center.', color: '#e67e22' },
    { type: 'Medical Waste', suggest: 'DANGER: Dispose only in RED biohazard bins.', color: '#e74c3c' }
];

function classifyWaste(input) {
    if (input.files && input.files[0]) {
        document.getElementById('aiWasteUploadText').innerText = "Analyzing image...";
        
        // Simulate AI Processing delay
        setTimeout(() => {
            const randomType = mockWasteTypes[Math.floor(Math.random() * mockWasteTypes.length)];
            
            document.getElementById('aiWasteUploadText').innerText = "Image Analyzed Successfully!";
            document.getElementById('aiWasteTypeLabel').innerText = randomType.type;
            document.getElementById('aiWasteTypeLabel').style.color = randomType.color;
            document.getElementById('aiWasteSuggestion').innerText = "Suggestion: " + randomType.suggest;
            
            const resultBox = document.getElementById('aiWasteResult');
            resultBox.style.borderLeftColor = randomType.color;
            resultBox.style.display = 'block';
            
            showToast("AI Classification Complete");
        }, 1500);
    }
}

// Chatbot Logic
function handleChatEnter(e) {
    if(e.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if(!text) return;
    
    const chatWindow = document.getElementById('chatWindow');
    
    // Add user message
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.innerText = text;
    chatWindow.appendChild(userBubble);
    
    input.value = '';
    chatWindow.scrollTop = chatWindow.scrollHeight;
    
    // Simulate typing status
    const botTyping = document.createElement('div');
    botTyping.className = 'chat-bubble bot';
    botTyping.innerText = 'typing...';
    botTyping.style.opacity = '0.6';
    chatWindow.appendChild(botTyping);
    
    // Generate AI response
    setTimeout(() => {
        chatWindow.removeChild(botTyping);
        const botBubble = document.createElement('div');
        botBubble.className = 'chat-bubble bot';
        
        const lowerText = text.toLowerCase();
        if(lowerText.includes('truck') || lowerText.includes('time')) {
            botBubble.innerText = "Garbage trucks usually arrive in Anna Nagar around 8:00 AM and KK Nagar around 9:30 AM. You can track them live from the Home screen!";
        } else if (lowerText.includes('report') || lowerText.includes('complaint')) {
            botBubble.innerText = "To report garbage, click 'Report Garbage' on the home screen, upload a photo, and share your GPS location. Officers will handle it within 24 hours.";
        } else if (lowerText.includes('tamil')) {
            botBubble.innerText = "வணக்கம்! குப்பை லாரிகளை கண்காணிக்க மற்றும் புகார் அளிக்க இந்த செயலியை பயன்படுத்தலாம்.";
        } else {
            botBubble.innerText = "I'm the Swachh Madurai AI. I can help you with truck timings, waste segregation rules, and how to use this app. What do you need help with?";
        }
        
        chatWindow.appendChild(botBubble);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }, 1000);
}
