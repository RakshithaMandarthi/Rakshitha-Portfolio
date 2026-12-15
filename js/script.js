// === Portfolio Website Interactivity ===

// Typing Animation for Hero Section
const typingElement = document.getElementById('typing');
const typingStrings = [
	'Web Developer',
	'BCA Student'
];
let typingIndex = 0, charIndex = 0, isDeleting = false;

function type() {
	if (!typingElement) return;
	const current = typingStrings[typingIndex];
	if (isDeleting) {
		typingElement.textContent = current.substring(0, charIndex--);
		if (charIndex < 0) {
			isDeleting = false;
			typingIndex = (typingIndex + 1) % typingStrings.length;
			setTimeout(type, 700);
		} else {
			setTimeout(type, 60);
		}
	} else {
		typingElement.textContent = current.substring(0, charIndex++);
		if (charIndex > current.length) {
			isDeleting = true;
			setTimeout(type, 1200);
		} else {
			setTimeout(type, 110);
		}
	}
}
type();

// Smooth Scrolling for Navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
	link.addEventListener('click', function(e) {
		const target = document.querySelector(this.getAttribute('href'));
		if (target) {
			e.preventDefault();
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
			navLinks?.classList.remove('open');
			mobileMenuToggle?.setAttribute('aria-expanded', 'false');
		}
	});
});

// Mobile Navigation Menu
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (mobileMenuToggle && navLinks) {
	mobileMenuToggle.addEventListener('click', () => {
		const isOpen = navLinks.classList.toggle('open');
		mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
		mobileMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
	});
	navLinks.querySelectorAll('a').forEach(link => {
		link.addEventListener('click', () => {
			navLinks.classList.remove('open');
			mobileMenuToggle.setAttribute('aria-expanded', 'false');
			mobileMenuToggle.setAttribute('aria-label', 'Open navigation');
		});
	});
}

// Intersection Observer for Animations
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
	const observer = new IntersectionObserver((entries, obs) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('animated');
				obs.unobserve(entry.target);
			}
		});
	}, { threshold: 0.15 });

	document.querySelectorAll('[data-animate], .section, .skill-card, .project-card, .internship-card, .certificate-preview').forEach(el => {
		el.setAttribute('data-animate', '');
		observer.observe(el);
	});
}

// Certificate and internship image preview
const certPreviews = document.querySelectorAll('.certificate-preview');
const certModal = document.getElementById('certificate-modal');
const modalImg = document.getElementById('modal-img');
const modalClose = document.getElementById('modal-close');
let lastPreviewTrigger = null;

function closeCertificateModal() {
	if (!certModal || !modalImg) return;
	certModal.classList.remove('active');
	certModal.setAttribute('aria-hidden', 'true');
	modalImg.removeAttribute('src');
	lastPreviewTrigger?.focus();
}

certPreviews.forEach(preview => {
	preview.addEventListener('click', function(e) {
		e.preventDefault();
		const previewImage = this.querySelector('.preview-image');
		const imgSrc = previewImage?.src || this.href;
		if (imgSrc && certModal && modalImg) {
			lastPreviewTrigger = this;
			modalImg.src = imgSrc;
			modalImg.alt = previewImage?.alt || 'Certificate preview';
			certModal.classList.add('active');
			certModal.setAttribute('aria-hidden', 'false');
			modalClose?.focus();
		}
	});
});
if (modalClose && certModal) {
	modalClose.addEventListener('click', closeCertificateModal);
	certModal.addEventListener('click', (e) => {
		if (e.target === certModal) {
			closeCertificateModal();
		}
	});
	window.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && certModal.classList.contains('active')) {
			closeCertificateModal();
		} else if (e.key === 'Tab' && certModal.classList.contains('active')) {
			e.preventDefault();
			modalClose.focus();
		}
	});
}
