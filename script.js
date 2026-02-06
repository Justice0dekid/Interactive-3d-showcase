// ELEMENTS
const modal = document.getElementById("purchaseModal");
const purchaseBtn = document.getElementById("purchaseBtn");
const closeBtn = document.querySelector(".close-btn");
const contactForm = document.getElementById("contactForm");
const sizeButtons = document.querySelectorAll('.size-btn');
const phoneInput = document.getElementById('phone');

// 1. SIZE SELECTION LOGIC
sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.size-btn.active').classList.remove('active');
        btn.classList.add('active');
    });
});

// 2. MODAL OPEN/CLOSE
purchaseBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; };

// 3. SMART PHONE MASKING (123) 456-7890
phoneInput.addEventListener('input', (e) => {
    let x = e.target.value.replace(/\D/g, '').match(/(\d{0,3})(\d{0,3})(\d{0,4})/);
    e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
});

// 4. FORM SUBMISSION
contactForm.onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const size = document.querySelector('.size-btn.active').innerText;
    
    alert("Order received! We'll email you at ${email} regarding your size ${size} request.");
    
    modal.style.display = "none";
    contactForm.reset();
};