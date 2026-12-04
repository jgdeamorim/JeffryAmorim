$(document).ready(function(){
    initNavLink();
	initSidebar();
	initSidebarDropdown();
	initStickyHeader();
	initAnimationScroll();
    initCounter();
    initScheduleCount();
    initHeroWordSlider();
});

function initStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    let framePending = false;
    const syncHeader = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
        framePending = false;
    };

    window.addEventListener("scroll", () => {
        if (framePending) return;
        framePending = true;
        window.requestAnimationFrame(syncHeader);
    }, { passive: true });

    syncHeader();
}

function initHeroWordSlider() {
    const word = document.querySelector("[data-hero-word]");
    const finale = document.querySelector("[data-hero-finale]");
    if (!word || !finale) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sequence = [
        { word: "Intelligence", finale: "Futures", hold: 2000 },
        { word: "Adaptive", finale: "Futures", hold: 2000 },
        { word: "Evolution", finale: "Futures", hold: 2000 },
        { word: "Digital", finale: "Futures", hold: 2000 },
        { word: "Digital", finale: "Now.", hold: 5000 }
    ];

    if (reducedMotion.matches) {
        word.textContent = "Digital";
        finale.textContent = "Futures";
        return;
    }

    let index = 0;
    let timer;
    word.textContent = sequence[index].word;
    finale.textContent = sequence[index].finale;

    const scheduleNext = () => {
        window.clearTimeout(timer);
        timer = window.setTimeout(advance, sequence[index].hold);
    };

    function advance() {
        if (document.hidden) {
            timer = window.setTimeout(advance, 250);
            return;
        }
        if (reducedMotion.matches) {
            word.textContent = "Digital";
            finale.textContent = "Futures";
            return;
        }

        const prevWord = sequence[index].word;
        const prevFinale = sequence[index].finale;
        index = (index + 1) % sequence.length;
        const { word: nextWord, finale: nextFinale } = sequence[index];
        const wordChanged = nextWord !== prevWord;
        const finaleChanged = nextFinale !== prevFinale;

        if (wordChanged) word.classList.add("is-changing");
        if (finaleChanged) finale.classList.add("is-changing");
        window.setTimeout(() => {
            if (wordChanged) word.textContent = nextWord;
            if (finaleChanged) finale.textContent = nextFinale;
            window.requestAnimationFrame(() => {
                if (wordChanged) word.classList.remove("is-changing");
                if (finaleChanged) finale.classList.remove("is-changing");
                scheduleNext();
            });
        }, 360);
    }

    scheduleNext();
}

function initNavLink() {
	const currentUrl = window.location.href;
	$(".navbar-nav .nav-link").each(function() {
		if (this.href === currentUrl) {
			$(this).addClass("active");
		}
	});
	$(".navbar-nav .dropdown-menu .dropdown-item").each(function() {
		if (this.href === currentUrl) {
			$(this).addClass("active");
			$(this).closest(".dropdown").find(".nav-link.dropdown-toggle").addClass("active");
		}
	});
}

function initSidebar() {
    const trigger = document.querySelector(".nav-btn");
    const sidebar = document.querySelector("#mobile-navigation");
    const overlay = document.querySelector(".sidebar-overlay");
    const closeButton = sidebar?.querySelector(".sidebar-close-btn");

    if (!trigger || !sidebar || !overlay || !closeButton) return;

    function closeSidebar(restoreFocus = true) {
        sidebar.classList.remove("active");
        overlay.classList.remove("active");
        sidebar.setAttribute("aria-hidden", "true");
        sidebar.inert = true;
        trigger.setAttribute("aria-expanded", "false");
        trigger.setAttribute("aria-label", "Abrir navegação");
        if (restoreFocus) trigger.focus();
    }

    function openSidebar() {
        sidebar.inert = false;
        sidebar.setAttribute("aria-hidden", "false");
        sidebar.classList.add("active");
        overlay.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
        trigger.setAttribute("aria-label", "Fechar navegação");
        closeButton.focus();
    }

    trigger.addEventListener("click", () => {
        if (trigger.getAttribute("aria-expanded") === "true") closeSidebar();
        else openSidebar();
    });
    closeButton.addEventListener("click", () => closeSidebar());
    overlay.addEventListener("click", () => closeSidebar());

    sidebar.addEventListener("click", (event) => {
        if (event.target.closest("a[href]")) closeSidebar(false);
    });

    sidebar.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            const expanded = sidebar.querySelector(".sidebar-dropdown-trigger[aria-expanded='true']");
            if (expanded) {
                expanded.setAttribute("aria-expanded", "false");
                document.getElementById(expanded.getAttribute("aria-controls"))?.classList.remove("active");
                expanded.focus();
                return;
            }
            closeSidebar();
            return;
        }
        if (event.key !== "Tab") return;

        const focusable = [...sidebar.querySelectorAll("a[href], button:not(:disabled)")];
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });
}

function initSidebarDropdown() {
    $(document).on("click", ".sidebar-dropdown-trigger", function() {
        const trigger = this;
        const menu = document.getElementById(trigger.getAttribute("aria-controls"));
        if (!menu) return;

        const willOpen = trigger.getAttribute("aria-expanded") !== "true";
        document.querySelectorAll(".sidebar-dropdown-trigger[aria-expanded='true']").forEach((other) => {
            if (other === trigger) return;
            other.setAttribute("aria-expanded", "false");
            const otherMenu = document.getElementById(other.getAttribute("aria-controls"));
            otherMenu?.classList.remove("active");
        });
        trigger.setAttribute("aria-expanded", String(willOpen));
        menu.classList.toggle("active", willOpen);
    });
}

function initAnimationScroll() {
    const elements = document.querySelectorAll('[data-animation]');

    if (window.matchMedia && window.matchMedia('(max-width: 991.98px)').matches) {
        elements.forEach(el => {
            el.style.opacity = '1';
            el.classList.add('animated');
        });
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const el = entry.target;
            const animation = el.dataset.animation;

            const styles = getComputedStyle(el);

            const duration = el.dataset.duration 
                || styles.getPropertyValue('--anim-duration').trim() 
                || '1s';

            const delay = el.dataset.delay 
                || styles.getPropertyValue('--anim-delay').trim() 
                || '0s';

            el.style.animationName = animation;
            el.style.animationDuration = duration;
            el.style.animationDelay = delay;
            el.style.animationPlayState = 'running';
            el.classList.add('animated');

            observer.unobserve(el);
        });
    }, {
        threshold: 0.01,
        rootMargin: '140px 0px'
    });

    elements.forEach(el => {
        el.style.animationPlayState = 'paused';
        el.style.opacity = '0';
        observer.observe(el);
    });
}

function initCounter() {
    const $counters = $('.counter');
    
    const observer = new window.IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const $el = $(entry.target);
                
                // Gunakan parseFloat untuk mengizinkan bilangan desimal
                const targetCount = parseFloat($el.data('count')) || 0;
                
                let currentCount = 0;
                
                // Animation duration in milliseconds
                const duration = 2000;
                const increment = targetCount / (duration / 16);

                // Cek apakah targetCount adalah bilangan bulat atau desimal
                const isDecimal = !Number.isInteger(targetCount);

                const counter = setInterval(() => {
                    currentCount += increment;
                    
                    if (currentCount >= targetCount) {
                        currentCount = targetCount;
                        clearInterval(counter);
                    }
                    
                    // Jika desimal, tampilkan satu angka di belakang koma, jika tidak bulatkan
                    if (isDecimal) {
                        $el.text(currentCount.toFixed(1));
                    } else {
                        $el.text(Math.floor(currentCount));
                    }
                }, 16);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.01,
        rootMargin: '140px 0px'
    });
    
    $counters.each(function () {
        observer.observe(this);
    });
}

function initScheduleCount() {

    function createNewTarget() {
        const target = new Date();

        // tambah 1 tahun dari sekarang
        target.setFullYear(target.getFullYear() + 1);

        return target;
    }

    let targetDate = createNewTarget();

    function updateCountdown() {

        const now = new Date();
        const distance = targetDate - now;

        // reset otomatis jika countdown habis
        if (distance <= 0) {
            targetDate = createNewTarget();
            return;
        }

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        $("#countdown-days").text(days);
        $("#countdown-hours").text(
            String(hours).padStart(2, "0")
        );

        $("#countdown-minutes").text(
            String(minutes).padStart(2, "0")
        );

        $("#countdown-seconds").text(
            String(seconds).padStart(2, "0")
        );
    }

    updateCountdown();

    setInterval(updateCountdown, 1000);
}
