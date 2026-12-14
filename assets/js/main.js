/* =========================================================
   main.js — hiện từng chữ cái "Nguyễn Đức Long", hạt nền siêu nhẹ,
   màn chào và header tự ẩn khi cuộn. (Tối ưu 60-120fps, không lag.)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- 1. Tách từng chữ cái chuẩn tiếng Việt (NFC) ---------- */
    function splitLetters(el) {
        if (!el || el.dataset.splitDone === "1") return;
        var rawText = (el.textContent || "").trim();
        if (!rawText) return;

        el.dataset.splitDone = "1";
        el.setAttribute("aria-label", rawText);
        el.classList.add("letter-reveal-host");

        var normalized = rawText.normalize ? rawText.normalize("NFC") : rawText;
        var words = normalized.split(/\s+/);
        var frag = document.createDocumentFragment();
        var charIndex = 0;

        words.forEach(function (word, wIdx) {
            var wordSpan = document.createElement("span");
            wordSpan.className = "char-word";
            wordSpan.setAttribute("aria-hidden", "true");

            Array.from(word).forEach(function (ch) {
                var glyph = document.createElement("span");
                glyph.className = "char-glyph";
                glyph.style.setProperty("--char-idx", String(charIndex));
                glyph.textContent = ch;
                wordSpan.appendChild(glyph);
                charIndex += 1;
            });

            frag.appendChild(wordSpan);

            if (wIdx < words.length - 1) {
                var space = document.createElement("span");
                space.className = "char-space";
                space.setAttribute("aria-hidden", "true");
                space.innerHTML = "&nbsp;";
                frag.appendChild(space);
            }
        });

        el.textContent = "";
        el.appendChild(frag);
    }

    if (!prefersReduced) {
        document.body.classList.add("letter-split-ready");
        document.querySelectorAll("[data-letter-reveal]").forEach(splitLetters);
    } else {
        document.body.classList.add("curtain-opened");
    }

    /* ---------- 2. Smooth scroll ---------- */
    if (typeof SweetScroll !== "undefined") {
        new SweetScroll({
            duration: 560,
            easing: "easeOutQuint"
        });
    }

    /* ---------- 3. Hạt vàng cực nhẹ (tắt line_linked, tắt retina 4x, tắt hover canvas) ---------- */
    if (typeof particlesJS !== "undefined" && !prefersReduced) {
        particlesJS("particles-js", {
            particles: {
                number: { value: window.innerWidth < 700 ? 10 : 16, density: { enable: true, value_area: 1000 } },
                color: { value: "#c9a96e" },
                shape: { type: "circle" },
                opacity: { value: 0.28, random: true, anim: { enable: false } },
                size: { value: 2, random: true, anim: { enable: false } },
                line_linked: { enable: false },
                move: {
                    enable: true,
                    speed: 0.45,
                    direction: "top",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: false },
                    onclick: { enable: false },
                    resize: true
                }
            },
            retina_detect: false
        });

        document.addEventListener("visibilitychange", function () {
            if (!window.pJSDom || !window.pJSDom[0] || !window.pJSDom[0].pJS) return;
            var pjs = window.pJSDom[0].pJS;
            pjs.particles.move.enable = !document.hidden;
            if (!document.hidden) pjs.fn.particlesRefresh();
        });
    }

    /* ---------- 4. Màn chào (hai tấm màn mở ra sau khi chữ cái hiện xong) ---------- */
    var preloader = document.getElementById("preloader");
    var startTime = Date.now();
    var MIN_SHOW = prefersReduced ? 0 : 2100;
    var opened = false;

    function openCurtain() {
        if (opened) return;
        opened = true;
        setTimeout(function () {
            document.body.classList.add("curtain-opened");
            // Khóa nét chữ về ClearType gốc sau khi chạy xong hiệu ứng từng chữ cái
            setTimeout(function () {
                document.body.classList.add("letter-reveal-settled");
            }, 1350);
        }, prefersReduced ? 0 : 180);

        if (!preloader) return;
        preloader.classList.add("done");
        setTimeout(function () { preloader.classList.add("gone"); }, 1100);
    }
    function onReady() {
        var wait = Math.max(0, MIN_SHOW - (Date.now() - startTime));
        setTimeout(openCurtain, wait);
    }
    if (document.readyState === "complete") onReady();
    else window.addEventListener("load", onReady);
    setTimeout(openCurtain, 4000);

    /* ---------- 5. Header tự ẩn khi cuộn xuống, hiện khi cuộn lên ---------- */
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
}, false);
