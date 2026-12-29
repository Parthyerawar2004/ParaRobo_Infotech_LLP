/* ==========================================================================
   form.js — Contact Form Validation & Submission Feedback
   Tip: To receive live emails on Vercel, replace FORM_ENDPOINT with your
        Formspree or Web3Forms endpoint URL.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) return;

  const FORM_ENDPOINT = ''; // e.g. 'https://formspree.io/f/your-form-id'

  const showFeedback = (type, message) => {
    feedback.className = `form-feedback ${type}`;
    feedback.textContent = message;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.replace(/\D/g, '');
    const message = form.projectDetails.value.trim();

    if (!firstName || !lastName || !email || !phone || !message) {
      showFeedback('error', 'Please fill out all required fields before sending.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showFeedback('error', 'Please enter a valid work email address.');
      return;
    }

    if (phone.length < 10) {
      showFeedback('error', 'Please enter a valid 10-digit phone number.');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            firstName,
            lastName,
            company: form.company.value.trim(),
            email,
            phone: `+91 ${phone}`,
            projectDetails: message,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
      }

      showFeedback(
        'success',
        `Thank you, ${firstName}! Your inquiry has been received. Our Nagpur team will respond within 1 business day.`
      );
      form.reset();
    } catch (err) {
      showFeedback(
        'error',
        'Something went wrong while sending your message. Please email us directly at info@pararobo.in.'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
});
