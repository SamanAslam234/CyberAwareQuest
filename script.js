const allScenarios = [
    {
        id: 'phishing_1',
        title: 'Urgent Account Verification',
        description: 'You receive an urgent email from "Security@paypa1.com" stating your account will be suspended in 24 hours unless you log in and verify your identity immediately.',
        options: [
            {
                text: 'Click the link in the email and log in to fix it quickly.',
                scoreChange: -40,
                threatChange: 'HIGH',
                isCorrect: false,
                feedback: 'You fell for a phishing scam! The domain "paypa1.com" is a fake version of PayPal. Never click urgent links in emails without verifying the sender address.'
            },
            {
                text: 'Ignore the email completely.',
                scoreChange: -5,
                threatChange: 'LOW',
                isCorrect: false,
                feedback: 'Ignoring it is safe, but the best practice is to mark it as phishing or report it, so others do not get tricked.'
            },
            {
                text: 'Open a new tab, type the official website address yourself, and check your account.',
                scoreChange: 20,
                threatChange: 'LOW',
                isCorrect: true,
                feedback: 'Great job! Always navigate to important websites manually instead of clicking links in unexpected emails.'
            }
        ]
    },
    {
        id: 'malware_1',
        title: 'Unexpected Popup Alert',
        description: 'While browsing a news website, a large red popup appears: "WARNING! Your PC is infected with 5 viruses. Click here to download Antivirus Pro immediately!"',
        options: [
            {
                text: 'Click the "Download Antivirus" button just to be safe.',
                scoreChange: -50,
                threatChange: 'CRITICAL',
                isCorrect: false,
                feedback: 'Critical Error! This was "Scareware." By clicking the button, you actually initiated a malware download to your system.'
            },
            {
                text: 'Click the "X" or "Cancel" button inside the advertisement.',
                scoreChange: -20,
                threatChange: 'MED',
                isCorrect: false,
                feedback: 'Risky move. Sometimes the "X" or "Cancel" buttons within these popups are fake and will still trigger a download.'
            },
            {
                text: 'Close the browser tab entirely or press Ctrl+W.',
                scoreChange: 20,
                threatChange: 'LOW',
                isCorrect: true,
                feedback: 'Perfect! Closing the tab directly prevents any accidental clicks on malicious elements within the webpage.'
            }
        ]
    },
    {
        id: 'password_1',
        title: 'New Portal Registration',
        description: 'Your company requires you to create an account for a new internal HR portal. You need to set a password.',
        options: [
            {
                text: 'Use "Password123" so you don\'t forget it.',
                scoreChange: -30,
                threatChange: 'HIGH',
                isCorrect: false,
                feedback: 'Terrible choice. "Password123" is one of the most common passwords in the world and can be cracked in milliseconds.'
            },
            {
                text: 'Use the exact same password you use for your social media and personal email.',
                scoreChange: -40,
                threatChange: 'HIGH',
                isCorrect: false,
                feedback: 'Never reuse passwords! If one site gets breached, hackers will try that same password on all your other accounts (Credential Stuffing).'
            },
            {
                text: 'Use a unique passphrase like "BlueMonkey$Flying42!" and store it in a password manager.',
                scoreChange: 20,
                threatChange: 'LOW',
                isCorrect: true,
                feedback: 'Excellent! Long passphrases are much harder to crack, and password managers ensure you don\'t have to reuse them.'
            }
        ]
    },
    {
        id: 'physical_1',
        title: 'The Mystery USB Drive',
        description: 'You find a sleek, unmarked USB thumb drive lying in the employee parking lot just outside the main office entrance.',
        options: [
            {
                text: 'Plug it into your laptop to find a resume so you can return it to the owner.',
                scoreChange: -60,
                threatChange: 'CRITICAL',
                isCorrect: false,
                feedback: 'Catastrophic failure. USB drops are a common physical attack vector. Malicious payloads execute the second it is plugged in.'
            },
            {
                text: 'Take it home and plug it into your personal computer instead.',
                scoreChange: -40,
                threatChange: 'HIGH',
                isCorrect: false,
                feedback: 'Still very bad! While your company network is safe, you just infected your own personal computer and exposed your private data.'
            },
            {
                text: 'Don\'t touch it, or pick it up and hand it directly to the IT Security department.',
                scoreChange: 20,
                threatChange: 'LOW',
                isCorrect: true,
                feedback: 'Correct! IT can safely analyze the drive in an isolated environment (sandbox).'
            }
        ]
    },
    {
        id: 'software_download',
        title: 'Third-Party Software',
        description: 'You need a specific PDF editor for a fast-approaching deadline. The official version costs money, but you find a site offering "FreePDFProInstaller.exe".',
        options: [
            {
                text: 'Download and run the installer. You need it right now.',
                scoreChange: -40,
                threatChange: 'HIGH',
                isCorrect: false,
                feedback: 'You infected your computer with a Trojan. "Free" software from untrusted sources often bundles adware, spyware, or ransomware.'
            },
            {
                text: 'Upload the file to an online scanner (like VirusTotal) before running it.',
                scoreChange: 10,
                threatChange: 'MED',
                isCorrect: true,
                feedback: 'Good practice! Scanning files helps, although zero-day threats might still bypass it. Using approved official software is best.'
            },
            {
                text: 'Request the software through official IT channels, even if it takes longer.',
                scoreChange: 20,
                threatChange: 'LOW',
                isCorrect: true,
                feedback: 'Perfect! Installing unapproved "Shadow IT" software is a massive risk. Always follow company policy for software.'
            }
        ]
    }
];

let gameScenarios = [];
let currentScenarioIndex = 0;
let score = 100;
let threatLevel = 'LOW';

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    end: document.getElementById('end-screen')
};

const scoreDisplay = document.getElementById('score-display');
const threatDisplay = document.getElementById('threat-display');
const scenarioTitle = document.getElementById('scenario-title');
const scenarioDesc = document.getElementById('scenario-description');
const optionsContainer = document.getElementById('options-container');

const feedbackModal = document.getElementById('feedback-modal');
const feedbackTitle = document.getElementById('feedback-title');
const feedbackText = document.getElementById('feedback-text');
const nextBtn = document.getElementById('next-btn');

document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('restart-btn').addEventListener('click', startGame);
nextBtn.addEventListener('click', handleNextScenario);

function shuffleArray(array) {
    let newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function switchScreen(screenKey) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenKey].classList.add('active');
}

function startGame() {
    gameScenarios = shuffleArray(allScenarios);
    currentScenarioIndex = 0;
    score = 100;
    updateThreatDisplay('LOW');
    updateScoreDisplay();
    
    switchScreen('game');
    loadScenario();
}

function updateThreatDisplay(level) {
    threatLevel = level;
    threatDisplay.textContent = level;
    threatDisplay.className = 'stat-value'; // Reset classes
    
    let threatClass = 'threat-low';
    if(level === 'MED') threatClass = 'threat-med';
    if(level === 'HIGH') threatClass = 'threat-high';
    if(level === 'CRITICAL') threatClass = 'threat-critical';
    
    threatDisplay.classList.add(threatClass);
}

function updateScoreDisplay() {
    scoreDisplay.textContent = score;
    if (score < 50) scoreDisplay.style.color = 'var(--danger)';
    else scoreDisplay.style.color = '';
}

function loadScenario() {
    const scenario = gameScenarios[currentScenarioIndex];
    scenarioTitle.textContent = scenario.title;
    scenarioDesc.textContent = scenario.description;
    
    optionsContainer.innerHTML = '';
    document.getElementById('question-count').textContent =
    `Question ${currentScenarioIndex + 1} of ${gameScenarios.length}`;
    
    // Shuffle options for added randomness
    const shuffledOptions = shuffleArray(scenario.options);
    
    shuffledOptions.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text;
        btn.addEventListener('click', () => handleOptionClick(option));
        optionsContainer.appendChild(btn);
    });
}

function handleOptionClick(option) {
    // Math formulation for score constraints
    if (feedbackModal.classList.contains('active')) return;
    score += option.scoreChange;
    if (score > 100) score = 100;
    if (score < 0) score = 0;
    
    updateScoreDisplay();
    updateThreatDisplay(option.threatChange);
    
    showFeedback(option);
}

function showFeedback(option) {
    feedbackText.textContent = option.feedback;
    feedbackModal.className = 'modal active';

    if (option.scoreChange >= 20) {
        feedbackTitle.textContent = 'Nice, that was safe!';
        feedbackModal.classList.add('modal-success');
    } else if (option.isCorrect || option.scoreChange >= -5) {
        feedbackTitle.textContent = 'Not bad, but you can do better';
        feedbackModal.classList.add('modal-warning');
    } else {
        feedbackTitle.textContent = 'Oops, that was risky';
        feedbackModal.classList.add('modal-danger');
    }
    nextBtn.focus();
}

function handleNextScenario() {
    feedbackModal.classList.remove('active');
    
    // Check Game Over condition FIRST
    if (score === 0) {
        endGame('Game Over: System Compromised');
        return;
    }
    
    currentScenarioIndex++;
    
    if (currentScenarioIndex >= gameScenarios.length) {
        endGame(score >= 80 ? 'Simulation Passed: Secure Operation' : 'Simulation Complete: Training Needed');
    } else {
        loadScenario();
    }
}

function endGame(titleText) {
    switchScreen('end');
    document.getElementById('end-title').textContent = titleText;
    document.getElementById('final-score').textContent = score;
    
    const messageEl = document.getElementById('end-message');
    if (score === 0) {
        messageEl.textContent = "Your security practices were insufficient. Your simulated system has been completely compromised by cyber threats. Re-take the training to improve your awareness.";
        messageEl.style.color = "var(--danger)";
    } else if (score >= 80) {
        messageEl.textContent = "Excellent job! You demonstrated strong cybersecurity awareness. You accurately identified and mitigated multiple threats.";
        messageEl.style.color = "var(--success)";
    } else {
        messageEl.textContent = "You survived, but your system took some damage. Please review cybersecurity best practices.";
        messageEl.style.color = "var(--warning)";
    }
}
