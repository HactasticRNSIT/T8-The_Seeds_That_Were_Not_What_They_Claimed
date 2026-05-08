// frontend/js/verify.js

document.addEventListener('DOMContentLoaded', () => {
    const verifyForm = document.getElementById('verify-form');
    const resultCard = document.getElementById('result-card');
    const verifyBtn = document.getElementById('verify-btn');
    const scanContainer = document.querySelector('.scan-container');

    if (!verifyForm) return;

    verifyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const productId = document.getElementById('product-id-input').value.trim().toUpperCase();

        if (!productId) {
            if(typeof showNotification === 'function') showNotification('Please enter a Product ID', 'error');
            return;
        }

        // Start scanning animation
        if (scanContainer) scanContainer.classList.add('scanning');
        
        const originalText = verifyBtn.innerHTML;
        verifyBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying with Blockchain...';
        verifyBtn.disabled = true;

        // Hide previous result if any
        resultCard.style.display = 'none';
        resultCard.className = 'glass-panel panel fade-in';

        // Simulate API check
        setTimeout(() => {
            verifyBtn.innerHTML = originalText;
            verifyBtn.disabled = false;
            if (scanContainer) scanContainer.classList.remove('scanning');

            renderResult(productId);
        }, 2000);
    });

    function renderResult(id) {
        resultCard.style.display = 'block';
        
        let resultHtml = '';
        let isGenuine = id !== 'COPY999';

        if (isGenuine) {
            resultCard.classList.add('visible');
            resultHtml = `
                <div class="result-header text-center" style="margin-bottom: 20px;">
                    <div class="pulse" style="width: 80px; height: 80px; background: rgba(0,230,118,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px auto;">
                        <i class="fas fa-check-circle" style="font-size: 3rem; color: var(--accent-green);"></i>
                    </div>
                    <h2 style="color: var(--accent-green);">Genuine Product</h2>
                    <p class="text-muted">Product ID: ${id} | Authenticated via AgriShield</p>
                </div>
                <div class="divider"></div>
                <div class="product-details" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 20px;">
                    <div><p class="text-muted" style="margin:0; font-size:0.9rem;">Manufacturer</p><p style="margin:0; font-weight:600;">Kisan Seeds Ltd.</p></div>
                    <div><p class="text-muted" style="margin:0; font-size:0.9rem;">Batch Number</p><p style="margin:0; font-weight:600;">BT-${Math.floor(Math.random() * 9000)+1000}</p></div>
                    <div><p class="text-muted" style="margin:0; font-size:0.9rem;">First Scanned</p><p style="margin:0; font-weight:600;">${new Date(Date.now() - 86400000 * 5).toLocaleDateString()}</p></div>
                    <div><p class="text-muted" style="margin:0; font-size:0.9rem;">Total Scans</p><p style="margin:0; font-weight:600;">1 (First Retail Scan)</p></div>
                </div>
            `;
            if(typeof showNotification === 'function') showNotification('Product is genuine!');
        } else {
            resultCard.classList.add('visible');
            // Counterfeit specific style overrides
            resultCard.style.border = '1px solid var(--danger-red)';
            resultHtml = `
                <div class="result-header text-center" style="margin-bottom: 20px;">
                    <div class="pulse-danger" style="width: 80px; height: 80px; background: rgba(255,59,48,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px auto;">
                        <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: var(--danger-red);"></i>
                    </div>
                    <h2 style="color: var(--danger-red);">Counterfeit Warning!</h2>
                    <p class="text-muted">Product ID: ${id} | Replay Attack Detected</p>
                </div>
                <div class="divider"></div>
                <div style="background: rgba(255,59,48,0.1); padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h4 style="color: var(--danger-red); margin-top: 0;"><i class="fas fa-shield-alt"></i> Security Alert</h4>
                    <p style="margin:0; font-size:0.9rem;">This QR code was previously scanned <strong>14 times</strong> across 3 different states. It is highly likely a cloned code.</p>
                </div>
                <div class="product-details" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <div><p class="text-muted" style="margin:0; font-size:0.9rem;">Original Scan Location</p><p style="margin:0; font-weight:600; color: var(--danger-red);">Punjab, India</p></div>
                    <div><p class="text-muted" style="margin:0; font-size:0.9rem;">Current Scan Location</p><p style="margin:0; font-weight:600; color: var(--danger-red);">Bihar, India (Suspicious Distance)</p></div>
                </div>
            `;
            if(typeof showNotification === 'function') showNotification('Warning: Potential Counterfeit!', 'error');
        }

        resultCard.innerHTML = resultHtml;
    }
});
