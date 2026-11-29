(() => {
    const mobile = matchMedia('(max-width: 767px)');
    const actions = document.querySelector('.mobile-catalog-actions');
    const toggle = actions.querySelector('.mobile-filter-toggle');
    const form = document.getElementById('property-filter');

    function sync() {
        actions.hidden = !mobile.matches;
        form.hidden = mobile.matches && toggle.getAttribute('aria-expanded') !== 'true';
    }
    toggle.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', String(form.hidden));
        sync();
    });
    mobile.addEventListener('change', sync);
    sync();
})();
