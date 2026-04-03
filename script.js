// ============================================
// CONFIG — Replace with your email address
// ============================================
const FORMSUBMIT_EMAIL = 'brosullivan@microsoft.com'; // ← CHANGE THIS to your real email

// ============================================
// NAVIGATION
// ============================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ============================================
// PORTFOLIO FILTERS
// ============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.style.display = '';
                item.style.animation = 'fadeIn 0.4s ease';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ============================================
// TESTIMONIAL SLIDER
// ============================================
const track = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('testimonialDots');
const cards = track.querySelectorAll('.testimonial-card');
let currentSlide = 0;

// Create dots
cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
});

function goToSlide(index) {
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
        d.classList.toggle('active', i === index);
    });
}

prevBtn.addEventListener('click', () => {
    goToSlide(currentSlide === 0 ? cards.length - 1 : currentSlide - 1);
});

nextBtn.addEventListener('click', () => {
    goToSlide(currentSlide === cards.length - 1 ? 0 : currentSlide + 1);
});

// Auto-advance every 6 seconds
let autoSlide = setInterval(() => {
    goToSlide(currentSlide === cards.length - 1 ? 0 : currentSlide + 1);
}, 6000);

// Pause on hover
track.addEventListener('mouseenter', () => clearInterval(autoSlide));
track.addEventListener('mouseleave', () => {
    autoSlide = setInterval(() => {
        goToSlide(currentSlide === cards.length - 1 ? 0 : currentSlide + 1);
    }, 6000);
});

// ============================================
// BOOKING SYSTEM — CALENDAR
// ============================================
let selectedDate = null;
let selectedTime = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

const calendarDays = document.getElementById('calendarDays');
const calendarMonth = document.getElementById('calendarMonth');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');

const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

function renderCalendar() {
    calendarDays.innerHTML = '';
    calendarMonth.textContent = `${monthNames[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Adjust so Monday is first (0=Mon, 6=Sun)
    const startDay = firstDay === 0 ? 6 : firstDay - 1;

    // Empty cells before first day
    for (let i = 0; i < startDay; i++) {
        const empty = document.createElement('button');
        empty.type = 'button';
        empty.classList.add('calendar-day', 'empty');
        calendarDays.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = day;
        btn.classList.add('calendar-day');

        const date = new Date(currentYear, currentMonth, day);
        date.setHours(0, 0, 0, 0);

        // Disable past dates and Sundays
        if (date < today || date.getDay() === 0) {
            btn.classList.add('disabled');
        } else {
            btn.addEventListener('click', () => selectDate(date, btn));
        }

        // Highlight today
        if (date.getTime() === today.getTime()) {
            btn.classList.add('today');
        }

        // Restore selection
        if (selectedDate && date.getTime() === selectedDate.getTime()) {
            btn.classList.add('selected');
        }

        calendarDays.appendChild(btn);
    }
}

prevMonthBtn.addEventListener('click', () => {
    const now = new Date();
    if (currentYear > now.getFullYear() || (currentYear === now.getFullYear() && currentMonth > now.getMonth())) {
        currentMonth--;
        if (currentMonth < 0) { currentMonth = 11; currentYear--; }
        renderCalendar();
    }
});

nextMonthBtn.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderCalendar();
});

function selectDate(date, btn) {
    selectedDate = date;
    document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
    btn.classList.add('selected');
    renderTimeSlots(date);
}

// ============================================
// BOOKING SYSTEM — TIME SLOTS
// ============================================
const timeSlotsContainer = document.getElementById('timeSlots');

function renderTimeSlots(date) {
    timeSlotsContainer.innerHTML = '';
    selectedTime = null;

    const isSaturday = date.getDay() === 6;
    const slots = isSaturday
        ? ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00']
        : ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

    // Simulate some random unavailability
    const seed = date.getDate() + date.getMonth();
    const unavailableIndices = new Set();
    unavailableIndices.add(seed % slots.length);
    unavailableIndices.add((seed + 3) % slots.length);

    slots.forEach((time, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = time;
        btn.classList.add('time-slot');

        if (unavailableIndices.has(i)) {
            btn.classList.add('unavailable');
            btn.title = 'This slot is already booked';
        } else {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
                btn.classList.add('selected');
                selectedTime = time;
            });
        }

        timeSlotsContainer.appendChild(btn);
    });
}

renderCalendar();

// ============================================
// BOOKING SYSTEM — MULTI-STEP FORM
// ============================================
const bookingForm = document.getElementById('bookingForm');
const steps = document.querySelectorAll('.booking-steps .step');
const stepLines = document.querySelectorAll('.booking-steps .step-line');

function nextStep(current) {
    // Validation
    if (current === 1) {
        const selected = document.querySelector('input[name="service"]:checked');
        if (!selected) {
            showToast('Please select a service to continue.', 'warning');
            return;
        }
    }
    if (current === 2) {
        if (!selectedDate || !selectedTime) {
            showToast('Please select both a date and time slot.', 'warning');
            return;
        }
    }

    document.getElementById(`step${current}`).classList.remove('active');
    document.getElementById(`step${current + 1}`).classList.add('active');

    steps[current].classList.remove('active');
    steps[current].classList.add('completed');
    steps[current + 1 - 1].classList.add('active'); // fix: next step index
    if (current < steps.length) {
        steps[current].classList.add('active');
    }

    // Update step indicators
    updateSteps(current + 1);

    // If moving to step 3, show summary
    if (current + 1 === 3) {
        showBookingSummary();
    }
}

function prevStep(current) {
    document.getElementById(`step${current}`).classList.remove('active');
    document.getElementById(`step${current - 1}`).classList.add('active');
    updateSteps(current - 1);
}

function updateSteps(activeStep) {
    steps.forEach((step, i) => {
        const stepNum = i + 1;
        step.classList.remove('active', 'completed');
        if (stepNum < activeStep) step.classList.add('completed');
        if (stepNum === activeStep) step.classList.add('active');
    });

    stepLines.forEach((line, i) => {
        line.classList.toggle('active', i < activeStep - 1);
    });
}

function showBookingSummary() {
    const service = document.querySelector('input[name="service"]:checked');
    const serviceName = service ? service.closest('.service-option').querySelector('.option-name').textContent : '';
    const servicePrice = service ? service.closest('.service-option').querySelector('.option-price').textContent : '';

    const dateStr = selectedDate ? selectedDate.toLocaleDateString('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }) : '';

    const summary = document.getElementById('bookingSummary');
    summary.innerHTML = `
        <h4>Booking Summary</h4>
        <div class="summary-row">
            <span class="summary-label">Service</span>
            <span class="summary-value">${escapeHtml(serviceName)}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">Date</span>
            <span class="summary-value">${escapeHtml(dateStr)}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">Time</span>
            <span class="summary-value">${escapeHtml(selectedTime || '')}</span>
        </div>
        <div class="summary-row">
            <span class="summary-label">Starting Price</span>
            <span class="summary-value">${escapeHtml(servicePrice)}</span>
        </div>
    `;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(bookingForm);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const address = formData.get('address');
    const notes = formData.get('notes');

    // Basic validation
    if (!firstName || !lastName || !email) {
        showToast('Please fill in all required fields.', 'warning');
        return;
    }

    const service = document.querySelector('input[name="service"]:checked');
    const serviceName = service ? service.closest('.service-option').querySelector('.option-name').textContent : '';

    const dateStr = selectedDate ? selectedDate.toLocaleDateString('en-GB', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }) : '';

    // Disable submit button while sending
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Send to Formsubmit.co
    const submitData = new FormData();
    submitData.append('_subject', `New Booking: ${serviceName}`);
    submitData.append('Service', serviceName);
    submitData.append('Date', dateStr);
    submitData.append('Time', selectedTime || '');
    submitData.append('First Name', firstName);
    submitData.append('Last Name', lastName);
    submitData.append('Email', email);
    submitData.append('Phone', phone || '');
    submitData.append('Address', address || '');
    submitData.append('Notes', notes || '');
    submitData.append('_captcha', 'false');
    submitData.append('_template', 'table');

    fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
        method: 'POST',
        body: submitData
    })
    .then(res => res.json())
    .then(data => {
        // Show success
        bookingForm.style.display = 'none';
        const success = document.getElementById('bookingSuccess');
        success.classList.add('show');

        document.getElementById('confirmationDetails').innerHTML = `
            <div class="summary-row">
                <span class="summary-label">Service</span>
                <span class="summary-value">${escapeHtml(serviceName)}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Date</span>
                <span class="summary-value">${escapeHtml(dateStr)}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Time</span>
                <span class="summary-value">${escapeHtml(selectedTime || '')}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Name</span>
                <span class="summary-value">${escapeHtml(firstName)} ${escapeHtml(lastName)}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Email</span>
                <span class="summary-value">${escapeHtml(email)}</span>
            </div>
        `;

        showToast('Booking confirmed! We\'ll be in touch soon.', 'success');
    })
    .catch(() => {
        showToast('Something went wrong. Please try again or call us directly.', 'warning');
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Confirm Booking ✓';
    });
});

function resetBooking() {
    bookingForm.style.display = '';
    bookingForm.reset();
    document.getElementById('bookingSuccess').classList.remove('show');
    selectedDate = null;
    selectedTime = null;

    // Reset steps
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.getElementById('step1').classList.add('active');
    updateSteps(1);
    renderCalendar();

    timeSlotsContainer.innerHTML = '<p class="slot-hint">Select a date to see available slots</p>';
}

// ============================================
// CONTACT FORM
// ============================================
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const formData = new FormData(form);
    formData.append('_subject', 'New Contact Message from Website');
    formData.append('_captcha', 'false');
    formData.append('_template', 'table');

    fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        showToast('Message sent! We\'ll get back to you within 24 hours.', 'success');
        form.reset();
    })
    .catch(() => {
        showToast('Something went wrong. Please try again or email us directly.', 'warning');
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    });
});

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'info') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach(t => t.remove());

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    toast.style.cssText = `
        position: fixed;
        bottom: 32px;
        right: 32px;
        padding: 16px 28px;
        border-radius: 12px;
        font-family: 'Inter', sans-serif;
        font-size: 0.95rem;
        font-weight: 500;
        z-index: 9999;
        animation: slideUp 0.4s ease;
        max-width: 400px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        ${type === 'success' ? 'background: #166534; color: white;' : ''}
        ${type === 'warning' ? 'background: #92400e; color: white;' : ''}
        ${type === 'info' ? 'background: #1e40af; color: white;' : ''}
    `;

    document.body.appendChild(toast);

    // Add animation keyframes if not already present
    if (!document.getElementById('toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
            @keyframes slideUp {
                from { transform: translateY(20px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Animate elements on scroll
document.querySelectorAll('.service-card, .portfolio-item, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
