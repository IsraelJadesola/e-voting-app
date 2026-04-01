const votedUsers = new Set();

// vote counts
let results = {
    "Candidate A": 0,
    "Candidate B": 0
};

const voterInput = document.getElementById('voterId');
const submitBtn = document.getElementById('submitBtn');
const messageEl = document.getElementById('message');

function setMessage(text, color = 'inherit') {
    if (!messageEl) return;
    messageEl.textContent = text;
    messageEl.style.color = color;
}

voterInput && voterInput.addEventListener('input', () => {
    const hasText = voterInput.value.trim() !== '';
    if (submitBtn) submitBtn.disabled = !hasText;
    if (messageEl && messageEl.textContent) messageEl.textContent = '';
});

voterInput && voterInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && submitBtn && !submitBtn.disabled) castVote();
});

function castVote() {
    const voterId = (voterInput && voterInput.value || '').trim();
    const candidateEl = document.getElementById('candidate');
    const candidate = candidateEl ? candidateEl.value : 'Candidate A';

    if (!voterId) {
        setMessage('Please enter a Voter ID!', 'red');
        return;
    }

    if (votedUsers.has(voterId)) {
        setMessage('Error: This ID has already voted!', 'red');
    } else {
        votedUsers.add(voterId);
        results[candidate] = (results[candidate] || 0) + 1;
        setMessage('Vote cast successfully!', 'green');
        updateDisplay();
    }

    if (voterInput) {
        voterInput.value = '';
        voterInput.focus();
    }
    if (submitBtn) submitBtn.disabled = true;
}

function updateDisplay() {
    const out = `Candidate A: ${results['Candidate A']}  •  Candidate B: ${results['Candidate B']}`;
    const resultsEl = document.getElementById('results');
    if (resultsEl) resultsEl.innerText = out;
}

updateDisplay();