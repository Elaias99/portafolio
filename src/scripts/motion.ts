const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const animateCounter = (element: HTMLElement) => {
	if (element.dataset.counterAnimated === 'true') return;

	const target = Number(element.dataset.counterTarget);
	if (!Number.isFinite(target)) return;

	const prefix = element.dataset.counterPrefix ?? '';
	const suffix = element.dataset.counterSuffix ?? '';
	const startedAt = performance.now();
	const duration = 900;

	element.dataset.counterAnimated = 'true';

	const tick = (now: number) => {
		const progress = clamp((now - startedAt) / duration, 0, 1);
		const eased = 1 - Math.pow(1 - progress, 3);
		element.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;

		if (progress < 1) requestAnimationFrame(tick);
	};

	requestAnimationFrame(tick);
};

const initializeMotion = () => {
	const root = document.documentElement;
	if (root.dataset.motionInitialized === 'true') return;

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
	const revealElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
	const progress = document.querySelector<HTMLElement>('[data-scroll-progress]');
	const rack = document.querySelector<HTMLElement>('[data-rack-motion]');

	root.dataset.motionInitialized = 'true';
	root.classList.add('motion-ready');

	document
		.querySelectorAll<HTMLElement>('.experience__rail, .services__cards, .projects__cards')
		.forEach((group) => {
			group.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element, index) => {
				element.style.setProperty('--reveal-delay', `${Math.min(index * 85, 255)}ms`);
			});
		});

	requestAnimationFrame(() => root.classList.add('is-page-loaded'));

	const reveal = (element: HTMLElement) => {
		element.classList.add('is-visible');
		element.querySelectorAll<HTMLElement>('[data-counter-target]').forEach(animateCounter);
		if (element.matches('[data-counter-target]')) animateCounter(element);
	};

	if (reducedMotion || !('IntersectionObserver' in window)) {
		revealElements.forEach(reveal);
	} else {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					reveal(entry.target as HTMLElement);
					observer.unobserve(entry.target);
				});
			},
			{ threshold: 0.12, rootMargin: '0px 0px -7% 0px' },
		);

		revealElements.forEach((element) => observer.observe(element));
	}

	if (finePointer && !reducedMotion) {
		document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((element) => {
			element.addEventListener('pointermove', (event) => {
				const rect = element.getBoundingClientRect();
				const x = (event.clientX - rect.left) / rect.width - 0.5;
				const y = (event.clientY - rect.top) / rect.height - 0.5;
				element.style.setProperty('--tilt-x', `${(-y * 2.4).toFixed(2)}deg`);
				element.style.setProperty('--tilt-y', `${(x * 2.8).toFixed(2)}deg`);
			});

			element.addEventListener('pointerleave', () => {
				element.style.setProperty('--tilt-x', '0deg');
				element.style.setProperty('--tilt-y', '0deg');
			});
		});

		if (rack) {
			rack.addEventListener('pointermove', (event) => {
				const rect = rack.getBoundingClientRect();
				const x = (event.clientX - rect.left) / rect.width - 0.5;
				const y = (event.clientY - rect.top) / rect.height - 0.5;
				rack.style.setProperty('--rack-x', `${(x * 9).toFixed(2)}px`);
				rack.style.setProperty('--rack-y', `${(y * 6).toFixed(2)}px`);
				rack.style.setProperty('--rack-rotate', `${(x * 0.7).toFixed(2)}deg`);
			});

			rack.addEventListener('pointerleave', () => {
				rack.style.setProperty('--rack-x', '0px');
				rack.style.setProperty('--rack-y', '0px');
				rack.style.setProperty('--rack-rotate', '0deg');
			});
		}
	}

	let frameRequested = false;
	const updateScrollEffects = () => {
		frameRequested = false;
		const scrollable = document.documentElement.scrollHeight - window.innerHeight;
		const ratio = scrollable > 0 ? clamp(window.scrollY / scrollable, 0, 1) : 0;
		progress?.style.setProperty('transform', `scaleX(${ratio})`);

		if (rack && !reducedMotion) {
			const rect = rack.getBoundingClientRect();
			const centerOffset = (rect.top + rect.height / 2) / window.innerHeight - 0.5;
			rack.style.setProperty('--rack-scroll', `${clamp(centerOffset * -10, -8, 8).toFixed(2)}px`);
		}
	};

	const requestScrollUpdate = () => {
		if (frameRequested) return;
		frameRequested = true;
		requestAnimationFrame(updateScrollEffects);
	};

	window.addEventListener('scroll', requestScrollUpdate, { passive: true });
	window.addEventListener('resize', requestScrollUpdate);
	updateScrollEffects();
};

initializeMotion();
document.addEventListener('astro:page-load', initializeMotion);
