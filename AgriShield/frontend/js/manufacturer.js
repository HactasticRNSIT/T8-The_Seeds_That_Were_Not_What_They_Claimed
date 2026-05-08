// frontend/js/manufacturer.js

document.addEventListener('DOMContentLoaded', () => {
    const productForm = document.getElementById('product-form');
    const generateBtn = document.getElementById('generate-btn');
    const qrCard = document.getElementById('qr-generated-card');
    const inventoryBody = document.getElementById('inventory-body');

    if (!productForm) return;

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Change button state
        const originalText = generateBtn.innerHTML;
        generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        generateBtn.disabled = true;

        // Simulate API Call
        setTimeout(() => {
            const productName = document.getElementById('product-name').value;
            const batchId = document.getElementById('batch-id').value;
            
            // Show Notification
            if(typeof showNotification === 'function') {
                showNotification('Product registered successfully!');
            }

            // Update UI
            document.getElementById('display-product-id').innerText = `AGRI-${Math.floor(Math.random() * 9000) + 1000}`;
            document.getElementById('display-batch-id').innerText = batchId;
            
            // Generate Fake QR (Using a simple placeholder logic or image)
            // Here we just reveal the card
            qrCard.style.display = 'block';
            qrCard.classList.add('fade-in', 'visible');

            // Add to table
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td><strong>AGRI-${Math.floor(Math.random() * 9000) + 1000}</strong></td>
                <td>${batchId}</td>
                <td><span class="badge badge-success">Active</span></td>
                <td>Manufacturer Facility</td>
                <td>0</td>
            `;
            inventoryBody.prepend(newRow);

            // Reset
            generateBtn.innerHTML = originalText;
            generateBtn.disabled = false;
            productForm.reset();

        }, 1500);
    });
});
