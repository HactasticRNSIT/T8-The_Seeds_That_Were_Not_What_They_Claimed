// frontend/js/dashboard.js

document.addEventListener('DOMContentLoaded', () => {
    // Fake Live Activity Feed
    const feedList = document.getElementById('activity-feed');
    if (!feedList) return;

    const activities = [
        { type: 'alert', icon: 'fa-exclamation-triangle', text: 'Multiple scans detected for ID AGRI-782 in Bihar.', time: 'Just now' },
        { type: 'info', icon: 'fa-check', text: 'Retailer Kisan Kendra verified 50 genuine products.', time: '2 mins ago' },
        { type: 'alert', icon: 'fa-ban', text: 'Replay attack prevented on ID COPY999 (Scan Count: 15).', time: '10 mins ago' },
        { type: 'info', icon: 'fa-truck', text: 'Batch BT-1024 successfully delivered to Punjab hub.', time: '1 hour ago' },
        { type: 'alert', icon: 'fa-shield-alt', text: 'Unusual scan pattern detected in UP region.', time: '2 hours ago' }
    ];

    let currentActivities = [...activities];

    function renderFeed() {
        feedList.innerHTML = '';
        currentActivities.forEach((act, i) => {
            const li = document.createElement('li');
            li.className = `activity-item fade-in delay-${(i % 4) * 100}`;
            li.innerHTML = `
                <div class="activity-icon ${act.type}">
                    <i class="fas ${act.icon}"></i>
                </div>
                <div class="activity-details">
                    <p>${act.text}</p>
                    <span class="activity-time">${act.time}</span>
                </div>
            `;
            feedList.appendChild(li);
            // Trigger animation
            setTimeout(() => li.classList.add('visible'), 50);
        });
    }

    renderFeed();

    // Simulate incoming data
    setInterval(() => {
        const newAct = {
            type: Math.random() > 0.7 ? 'alert' : 'info',
            icon: Math.random() > 0.7 ? 'fa-exclamation-triangle' : 'fa-check',
            text: `Random scan event registered for ID AGRI-${Math.floor(Math.random()*9000)+1000}.`,
            time: 'Just now'
        };
        
        currentActivities.unshift(newAct);
        if(currentActivities.length > 5) currentActivities.pop();
        
        renderFeed();
    }, 10000);
});
