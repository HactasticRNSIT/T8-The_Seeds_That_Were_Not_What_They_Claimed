// frontend/js/tracking.js

document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('track-search-btn');
    const searchInput = document.getElementById('track-input');
    const timelineContainer = document.getElementById('timeline-container');
    const simulateBtn = document.getElementById('simulate-transfer-btn');

    // Fake timeline data
    const timelineData = [
        { status: 'Manufactured', location: 'Punjab Facility', time: 'Oct 10, 2023 - 09:00 AM', completed: true },
        { status: 'Distributor Received', location: 'Delhi Hub', time: 'Oct 12, 2023 - 14:30 PM', completed: true },
        { status: 'Retailer Assigned', location: 'Kisan Kendra, UP', time: 'Pending transfer', completed: false },
        { status: 'Farmer Verified', location: 'Pending', time: '-', completed: false }
    ];

    if (searchBtn && timelineContainer) {
        searchBtn.addEventListener('click', renderTimeline);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') renderTimeline();
        });
    }

    if (simulateBtn) {
        simulateBtn.addEventListener('click', () => {
            const pendingIndex = timelineData.findIndex(item => !item.completed);
            if (pendingIndex !== -1) {
                simulateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Transferring...';
                simulateBtn.disabled = true;

                setTimeout(() => {
                    timelineData[pendingIndex].completed = true;
                    if(pendingIndex === 2) {
                        timelineData[pendingIndex].time = new Date().toLocaleString();
                    }
                    if(typeof showNotification === 'function') {
                        showNotification('Transfer simulated successfully!');
                    }
                    renderTimeline();
                    simulateBtn.innerHTML = '<i class="fas fa-truck"></i> Simulate Next Transfer';
                    simulateBtn.disabled = false;
                }, 1000);
            } else {
                if(typeof showNotification === 'function') showNotification('All transfers completed.', 'error');
            }
        });
    }

    function renderTimeline() {
        if (!searchInput.value) {
            if(typeof showNotification === 'function') showNotification('Please enter a Product ID', 'error');
            return;
        }

        timelineContainer.innerHTML = '';
        timelineContainer.classList.add('fade-in', 'visible');

        timelineData.forEach((step, index) => {
            const isLast = index === timelineData.length - 1;
            const dotClass = step.completed ? 'completed' : 'pending';
            const html = `
                <div class="timeline-item" style="display: flex; gap: 20px; margin-bottom: 30px; position: relative;">
                    ${!isLast ? '<div class="timeline-line" style="position: absolute; left: 11px; top: 30px; bottom: -30px; width: 2px; background: var(--glass-border); z-index: 0;"></div>' : ''}
                    <div class="timeline-dot ${dotClass}" style="width: 24px; height: 24px; border-radius: 50%; background: ${step.completed ? 'var(--accent-green)' : 'var(--secondary-dark)'}; border: 2px solid ${step.completed ? 'var(--accent-green)' : 'var(--text-muted)'}; z-index: 1; display: flex; align-items: center; justify-content: center; box-shadow: ${step.completed ? '0 0 10px var(--accent-green-glow)' : 'none'};">
                        ${step.completed ? '<i class="fas fa-check" style="font-size: 10px; color: #000;"></i>' : ''}
                    </div>
                    <div class="timeline-content glass-panel" style="flex: 1; padding: 20px;">
                        <h4 style="margin: 0 0 5px 0; color: ${step.completed ? 'var(--text-light)' : 'var(--text-muted)'}">${step.status}</h4>
                        <p style="margin: 0; font-size: 0.9rem; color: var(--text-muted);"><i class="fas fa-map-marker-alt"></i> ${step.location}</p>
                        <p style="margin: 5px 0 0 0; font-size: 0.8rem; color: var(--text-muted);"><i class="far fa-clock"></i> ${step.time}</p>
                    </div>
                </div>
            `;
            timelineContainer.insertAdjacentHTML('beforeend', html);
        });
    }
});
