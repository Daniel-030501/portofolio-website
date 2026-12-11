(() => {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const navigation = document.querySelector('#site-nav');
  const mobileViewport = window.matchMedia('(max-width: 767px)');

  function setMenuOpen(open, restoreFocus = false) {
    navigation.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    if (restoreFocus) menuToggle.focus({ preventScroll: true });
  }

  if (menuToggle && navigation) {
    menuToggle.hidden = false;
    document.documentElement.classList.add('js-enabled');

    menuToggle.addEventListener('click', () => {
      setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    navigation.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link) return;
      // Move focus out of the menu before it becomes hidden on small screens.
      if (mobileViewport.matches) {
        const destination = document.querySelector(link.getAttribute('href'));
        setMenuOpen(false);
        if (destination) {
          if (!destination.hasAttribute('tabindex')) {
            destination.setAttribute('tabindex', '-1');
            destination.addEventListener('blur', () => destination.removeAttribute('tabindex'), { once: true });
          }
          destination.focus({ preventScroll: true });
        }
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false, true);
      }
    });

    document.addEventListener('click', event => {
      if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) setMenuOpen(false);
    });

    mobileViewport.addEventListener('change', () => setMenuOpen(false));
  }

  const dialog = document.querySelector('#project-dialog');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogDescription = document.querySelector('#dialog-description');
  const dialogImage = document.querySelector('#dialog-image');
  let projectTrigger;

  if (dialog && typeof dialog.showModal === 'function') {
    document.documentElement.classList.add('has-project-dialog');

    document.querySelectorAll('[data-project]').forEach(trigger => {
      trigger.addEventListener('click', event => {
        event.preventDefault();
        if (dialog.open) return;

        const project = trigger.closest('article');
        const preview = project.querySelector('.project-image');
        dialogTitle.textContent = project.querySelector('h3').textContent;
        dialogDescription.textContent = project.querySelector('.project-fallback p').textContent;
        dialogImage.src = preview.getAttribute('src');
        dialogImage.alt = preview.alt;
        projectTrigger = trigger;
        document.body.classList.add('dialog-open');
        dialog.showModal();
        dialog.scrollTop = 0;
      });
    });

    dialog.querySelector('[data-dialog-close]').addEventListener('click', () => dialog.close());

    // Native modal dialogs can send a boundary Tab to browser chrome in Chrome.
    // Keep keyboard navigation cycling through the dialog's own controls.
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const controls = [...dialog.querySelectorAll('a[href], button:not([disabled])')];
      const first = controls[0];
      const last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // Only a click outside the dialog rectangle counts as a backdrop click.
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });

    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      projectTrigger?.focus({ preventScroll: true });
    });
  }

  if ('IntersectionObserver' in window) {
    const navLinks = [...document.querySelectorAll('#site-nav a')];
    const observer = new IntersectionObserver(entries => {
      const visible = entries.find(entry => entry.isIntersecting);
      if (!visible) return;
      navLinks.forEach(link => {
        if (link.hash === `#${visible.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-10% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
  }
})();
