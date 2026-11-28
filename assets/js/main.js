/* =========================================================
   main.js — particles vàng, màn chào, header tự ẩn,
   ánh sáng theo chuột, nút từ tính, con trỏ tùy biến.
   (Logic dự án / ngôn ngữ / cuộn mục nằm trong script.js, không đụng tới.)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    /* ---------- 1. Smooth scroll ---------- */
    if (typeof SweetScroll !== "undefined") {
        new SweetScroll({
            duration: 680,
            easing: "easeOutQuint"
        });
    }

    /* ---------- 2. Particles vàng, chậm và thưa ---------- */
    if (typeof particlesJS !== "undefined") {
        particlesJS("particles-js", {
            particles: {
                number: { value: prefersReduced ? 14 : (window.innerWidth < 700 ? 18 : 30), density: { enable: true, value_area: 900 } },
                color: { value: "#c9a96e" },
                shape: { type: "circle" },
                opacity: { value: 0.3, random: true, anim: { enable: false } },
                size: { value: 2.2, random: true, anim: { enable: false } },
                line_linked: { enable: true, distance: 150, color: "#c9a96e", opacity: 0.12, width: 1 },
                move: {
                    enable: !prefersReduced,
                    speed: 1.1,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "window",
                events: {
                    onhover: { enable: !prefersReduced, mode: "grab" },
                    onclick: { enable: false },
                    resize: true
                },
                modes: { grab: { distance: 160, line_linked: { opacity: 0.35 } } }
            },
            retina_detect: true
        });

        /* Tạm dừng hạt khi tab bị ẩn để đỡ tốn pin */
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

    /* ---------- 3. Màn chào (hai tấm màn mở ra) ---------- */
    var preloader = document.getElementById("preloader");
    var startTime = Date.now();
    var MIN_SHOW = prefersReduced ? 0 : 3000; // đủ lâu để từng chữ cái của tên hiện hết
    var opened = false;

    function openCurtain() {
        if (opened) return;
        opened = true;
        if (!preloader) return;
        preloader.classList.add("done");
        setTimeout(function () { preloader.classList.add("gone"); }, 1400);
    }
    function onReady() {
        var wait = Math.max(0, MIN_SHOW - (Date.now() - startTime));
        setTimeout(openCurtain, wait);
    }
    if (document.readyState === "complete") onReady();
    else window.addEventListener("load", onReady);
    // Phòng khi tài nguyên bên ngoài tải quá lâu
    setTimeout(openCurtain, 5000);

    /* ---------- 4. Header tự ẩn khi cuộn xuống, hiện khi cuộn lên ---------- */
    var header = document.querySelector(".main-header");
    var lastY = window.scrollY;
    var ticking = false;
    if (header) {
        window.addEventListener("scroll", function () {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                var y = window.scrollY;
                var navOpen = document.querySelector(".main-nav.active");
                if (y > lastY && y > 160 && !navOpen) header.classList.add("hide");
                else header.classList.remove("hide");
                lastY = y;
                ticking = false;
            });
        }, { passive: true });
    }

    /* Các hiệu ứng dưới đây chỉ bật trên máy có chuột */
    if (!finePointer || prefersReduced) return;

    /* ---------- 5. Ánh sáng đi theo chuột (About + Skills) ---------- */
    document.querySelectorAll(".spot").forEach(function (el) {
        el.addEventListener("mousemove", function (e) {
            var r = el.getBoundingClientRect();
            el.style.setProperty("--mx", (e.clientX - r.left) + "px");
            el.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
    });

    /* ---------- 6. Nút / icon "từ tính" ---------- */
    function attachMagnetic(el) {
        if (el._magnetic) return;
        el._magnetic = true;
        el.classList.add("magnetic");
        el.addEventListener("mousemove", function (e) {
            var r = el.getBoundingClientRect();
            var x = (e.clientX - (r.left + r.width / 2)) * 0.3;
            var y = (e.clientY - (r.top + r.height / 2)) * 0.3;
            el.style.transform = "translate(" + x + "px," + y + "px)";
        });
        el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    }
    document.querySelectorAll(".magnetic, .header-social a, .intro-social a, .footer-social a").forEach(attachMagnetic);

    /* ---------- 7. Con trỏ tùy biến ---------- */
    var dot = document.querySelector(".cursor-dot");
    var ring = document.querySelector(".cursor-ring");
    if (dot && ring) {
        document.body.classList.add("has-cursor");
        var mx = 0, my = 0, rx = 0, ry = 0;
        window.addEventListener("mousemove", function (e) {
            mx = e.clientX; my = e.clientY;
            document.body.classList.add("cursor-on");
            dot.style.transform = "translate(" + mx + "px," + my + "px)";
        });
        document.addEventListener("mouseleave", function () { document.body.classList.remove("cursor-on"); });
        (function follow() {
            rx += (mx - rx) * 0.16;
            ry += (my - ry) * 0.16;
            ring.style.transform = "translate(" + rx + "px," + ry + "px)";
            requestAnimationFrame(follow);
        })();
        // Dùng ủy quyền sự kiện vì thẻ dự án, nút... được script.js tạo động
        var hoverSel = "a, button, select, .skill-badge, .project-card, .stage-media-viewport, .filmstrip-item";
        document.addEventListener("mouseover", function (e) {
            if (e.target.closest && e.target.closest(hoverSel)) ring.classList.add("hover");
        });
        document.addEventListener("mouseout", function (e) {
            if (e.target.closest && e.target.closest(hoverSel)) ring.classList.remove("hover");
        });
    }
}, false);
