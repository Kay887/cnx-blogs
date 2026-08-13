/**
 * TUBELIGHT NAVBAR - Interactive Navigation Script
 * Standardized for CyberNeurix Ecosystem
 */

document.addEventListener('DOMContentLoaded', function () {
    // ==========================================
    // MOBILE MENU TOGGLE
    // ==========================================
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuContainer = document.getElementById('mobileMenuContainer');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');

    if (mobileMenuToggle && mobileMenuContainer && menuIcon && closeIcon) {
        mobileMenuToggle.addEventListener('click', function () {
            const isHidden = mobileMenuContainer.classList.contains('hidden');
            if (isHidden) {
                mobileMenuContainer.classList.remove('hidden');
                menuIcon.classList.add('hidden');
                closeIcon.classList.remove('hidden');
            } else {
                mobileMenuContainer.classList.add('hidden');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            }
        });
    }

    // ==========================================
    // TUBELIGHT NAVBAR - Dropdowns & Active States
    // ==========================================
    const navItems = document.querySelectorAll('.tubelight-nav-item');
    const navLinks = document.querySelectorAll('.tubelight-nav-link');
    let isMobile = window.innerWidth < 768;

    // Update state on resize
    window.addEventListener('resize', () => {
        isMobile = window.innerWidth < 768;
        closeAllDropdowns();
    });

    function closeAllDropdowns() {
        navItems.forEach(item => {
            item.classList.remove('active');
        });
    }

    function setActiveNavItem(item) {
        // Close other dropdowns
        navItems.forEach(navItem => {
            if (navItem !== item && navItem.classList.contains('has-dropdown')) {
                navItem.classList.remove('active');
            }
        });

        // Open/Toggle target
        if (item && item.classList.contains('has-dropdown')) {
            item.classList.add('active');
        }
    }

    navItems.forEach(item => {
        const link = item.querySelector('.tubelight-nav-link');
        const hasDropdown = item.classList.contains('has-dropdown');

        if (hasDropdown) {
            // Desktop: Hover to show dropdown
            item.addEventListener('mouseenter', () => {
                if (window.innerWidth >= 768) {
                    setActiveNavItem(item);
                }
            });

            item.addEventListener('mouseleave', () => {
                if (window.innerWidth >= 768) {
                    setTimeout(() => {
                        const dropdown = item.querySelector('.tubelight-dropdown');
                        if (!item.matches(':hover') && !(dropdown && dropdown.matches(':hover'))) {
                            item.classList.remove('active');
                        }
                    }, 100);
                }
            });

            // Mobile/Touch: Click to toggle
            if (link) {
                link.addEventListener('click', (e) => {
                    const isDesktop = window.innerWidth >= 768;
                    const isOpen = item.classList.contains('active');

                    if (!isDesktop) {
                        if (!isOpen) {
                            e.preventDefault();
                            setActiveNavItem(item);
                        }
                    }
                });
            }
        }
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.tubelight-navbar')) {
            closeAllDropdowns();
        }
    });

    // Close dropdowns on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllDropdowns();
        }
    });

    // Handle dropdown item clicks (close after click)
    const dropdownItems = document.querySelectorAll('.tubelight-dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', () => {
            closeAllDropdowns();
        });
    });

    // Mobile specific: Toggle mobile submenus
    const mobileMenuButtons = document.querySelectorAll('[data-mobile-menu]');
    mobileMenuButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-mobile-menu') + '-menu-mobile';
            const target = document.getElementById(targetId);
            if (target) {
                target.classList.toggle('hidden');
                // Optional: Rotate arrow icon if exists
                const arrow = this.querySelector('svg:last-child');
                if (arrow) arrow.classList.toggle('rotate-90');
            }
        });
    });
});
