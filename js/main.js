// Portfolio Website Main JavaScript
console.log("Portfolio Website Loaded");

// Live Time Footer
function updateTime() {
    let now = new Date();
    let time = now.toLocaleTimeString();
    let liveTimeElement = document.getElementById('liveTime');
    if (liveTimeElement) {
        liveTimeElement.textContent = time;
    }
}
updateTime();
setInterval(updateTime, 1000);

// Contact Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const thankYouBox = document.getElementById('thankYouBox');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // Show thank you message
            if (thankYouBox) {
                thankYouBox.style.display = 'block';
                thankYouBox.innerHTML = `
                    <div class="alert alert-success" role="alert">
                        <h4 class="alert-heading">Thank You, ${name}!</h4>
                        <p>Your message has been received. I'll get back to you at ${email} soon.</p>
                    </div>
                `;
            }
            
            // Reset form
            contactForm.reset();
            
            // Hide message after 5 seconds
            setTimeout(function() {
                if (thankYouBox) {
                    thankYouBox.style.display = 'none';
                }
            }, 5000);
        });
    }
});
