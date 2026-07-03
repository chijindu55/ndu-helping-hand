// Smooth scrolling for navigation links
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

// Store selected donation amount
let selectedAmount = null;

function setAmount(amount) {
    selectedAmount = amount;
    // Update button styles
    document.querySelectorAll('.donation-btn').forEach(btn => {
        btn.style.background = 'white';
        btn.style.color = '#7c3aed';
    });
    event.target.style.background = '#7c3aed';
    event.target.style.color = 'white';
    
    // Clear custom input
    document.getElementById('customAmount').value = '';
    
    console.log(`Selected amount: ₦${amount}`);
}

function donateCustom() {
    const customAmount = document.getElementById('customAmount').value;
    
    if (!customAmount || customAmount < 100) {
        alert('Please enter a valid amount (minimum ₦100)');
        return;
    }
    
    selectedAmount = customAmount;
    
    // Update button styles
    document.querySelectorAll('.donation-btn').forEach(btn => {
        btn.style.background = 'white';
        btn.style.color = '#7c3aed';
    });
    
    console.log(`Selected custom amount: ₦${customAmount}`);
    alert(`Thank you! You've selected ₦${customAmount}. Please proceed with payment via Opay.`);
}

function initiateOpayDonation() {
    if (!selectedAmount) {
        alert('Please select or enter a donation amount first');
        return;
    }
    
    const amount = selectedAmount;
    const accountNumber = '8022884518';
    const accountName = 'Chijindu Ijeh';
    const email = 'ericasi5567@gmail.com';
    
    // Create donation message
    const donationMessage = `Hello! I would like to donate ₦${amount} to Ndu Help Hand via Opay. Account: ${accountNumber} (${accountName}). I will send proof of payment to ${email}.`;
    
    alert(`Donation Amount: ₦${amount}\n\nOpay Account: ${accountNumber}\nAccount Name: ${accountName}\n\nPlease complete the payment and send proof to: ${email}`);
    
    // Optionally, you can integrate with Opay's API here in the future
    console.log(`Initiating donation: ₦${amount}`);
    
    // Reset
    selectedAmount = null;
    document.getElementById('customAmount').value = '';
    document.querySelectorAll('.donation-btn').forEach(btn => {
        btn.style.background = 'white';
        btn.style.color = '#7c3aed';
    });
}

// Add scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.stat-card, .value, .info-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});