document.addEventListener("DOMContentLoaded", function () {
    if (typeof SweetScroll !== "undefined") {
        new SweetScroll({
            duration: 680,
            easing: "easeOutQuint"
        });
    }

    if (typeof particlesJS !== "undefined") {
        var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        particlesJS("particles-js", {
            particles: {
                number: { value: prefersReduced ? 16 : 32, density: { enable: true, value_area: 860 } },
                color: { value: "#ffffff" },
                shape: {
                    type: "polygon",
                    stroke: { width: 0, color: "#000000" },
                    polygon: { nb_sides: 5 }
                },
                opacity: { value: 0.45, random: false, anim: { enable: false, speed: 1, opacity_min: 0.1, sync: false } },
                size: { value: 3, random: true, anim: { enable: false, speed: 12, size_min: 0.1, sync: false } },
                line_linked: { enable: true, distance: 150, color: "#ffffff", opacity: 0.35, width: 1 },
                move: {
                    enable: !prefersReduced,
                    speed: 2.6,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: { enable: false, rotateX: 600, rotateY: 1200 }
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: false, mode: "grab" },
                    onclick: { enable: !prefersReduced, mode: "push" },
                    resize: true
                },
                modes: {
                    grab: { distance: 360, line_linked: { opacity: 0.85 } },
                    bubble: { distance: 360, size: 32, duration: 2, opacity: 6, speed: 3 },
                    repulse: { distance: 180, duration: 0.4 },
                    push: { particles_nb: 3 },
                    remove: { particles_nb: 2 }
                }
            },
            retina_detect: true
        });

        /* Pause background particle canvas work when tab is hidden */
        document.addEventListener("visibilitychange", function () {
            if (!window.pJSDom || !window.pJSDom[0] || !window.pJSDom[0].pJS) return;
            var pjs = window.pJSDom[0].pJS;
            if (document.hidden) {
                pjs.particles.move.enable = false;
            } else if (!prefersReduced) {
                pjs.particles.move.enable = true;
                pjs.fn.particlesRefresh();
            }
        });
    }
}, false);
