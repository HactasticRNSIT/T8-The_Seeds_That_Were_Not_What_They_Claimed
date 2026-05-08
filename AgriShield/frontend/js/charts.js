// frontend/js/charts.js

document.addEventListener('DOMContentLoaded', () => {
    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') return;

    // Set global Chart.js defaults for dark theme
    Chart.defaults.color = '#a0aec0';
    Chart.defaults.borderColor = 'rgba(255, 255, 255, 0.1)';

    // 1. Scan Frequency Bar Chart
    const ctxScan = document.getElementById('scanChart');
    if (ctxScan) {
        new Chart(ctxScan, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Genuine Scans',
                    data: [120, 150, 180, 130, 210, 250, 190],
                    backgroundColor: '#00e676',
                    borderRadius: 4
                }, {
                    label: 'Suspicious Scans',
                    data: [5, 8, 15, 6, 22, 10, 4],
                    backgroundColor: '#ff3b30',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top' }
                },
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }

    // 2. Fraud Activity Line Graph
    const ctxFraud = document.getElementById('fraudChart');
    if (ctxFraud) {
        new Chart(ctxFraud, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Replay Attacks Detected',
                    data: [12, 19, 15, 25],
                    borderColor: '#ff3b30',
                    backgroundColor: 'rgba(255, 59, 48, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }

    // 3. Region-wise Counterfeit Activity Pie Chart
    const ctxRegion = document.getElementById('regionChart');
    if (ctxRegion) {
        new Chart(ctxRegion, {
            type: 'doughnut',
            data: {
                labels: ['Punjab', 'Haryana', 'UP', 'Bihar', 'Others'],
                datasets: [{
                    data: [30, 20, 25, 15, 10],
                    backgroundColor: [
                        '#00e676',
                        '#ffcc00',
                        '#ff9500',
                        '#ff3b30',
                        '#0a1128'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: { position: 'right' }
                }
            }
        });
    }
});
