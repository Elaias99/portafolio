const initializeHeaderNavigation = () => {
	document.querySelectorAll<HTMLElement>('[data-site-header]').forEach((header) => {
		if (header.dataset.initialized === 'true') return;

		const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
		const menu = header.querySelector<HTMLElement>('[data-menu]');

		if (!toggle || !menu) return;

		const closeMenu = () => {
			header.dataset.menuOpen = 'false';
			toggle.setAttribute('aria-expanded', 'false');
			toggle.setAttribute('aria-label', 'Abrir menú');
			const icon = toggle.querySelector('i');
			icon?.classList.replace('ph-x', 'ph-list');
		};

		toggle.addEventListener('click', () => {
			const isOpen = header.dataset.menuOpen === 'true';
			header.dataset.menuOpen = String(!isOpen);
			toggle.setAttribute('aria-expanded', String(!isOpen));
			toggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
			const icon = toggle.querySelector('i');

			if (isOpen) icon?.classList.replace('ph-x', 'ph-list');
			else icon?.classList.replace('ph-list', 'ph-x');
		});

		menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
		window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);

		header.dataset.initialized = 'true';
	});
};

initializeHeaderNavigation();
document.addEventListener('astro:page-load', initializeHeaderNavigation);
