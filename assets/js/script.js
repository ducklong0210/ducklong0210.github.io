document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        document.documentElement.classList.add('js-motion-ready');
    }

    /* ==========================================================================
       1. TRILINGUAL UI COPY
       ========================================================================== */
    const uiCopy = {
        default: {
            siteSlogan: 'Full-Stack Web & Game Developer',
            navabout: 'About Me',
            navskill: 'Skills',
            navproject: 'Projects',
            aboutMeTitle: 'About Me',
            introRole: 'Lập trình viên Web Full-Stack & Game Unity',
            introMeta: 'Công nghệ Phần mềm · Học viện Nông nghiệp Việt Nam · Hà Nội',
            introDesc: `Tôi là sinh viên chuyên ngành Công nghệ Phần mềm tại Học viện Nông nghiệp Việt Nam, phát triển song song hai mảng: <strong>Web Full-Stack</strong> (React, ASP.NET Core Web API, SQL Server) và <strong>Game 2D</strong> trên Unity &amp; C#.<br>
                        Tôi chú trọng kiến trúc mã nguồn rõ ràng, trải nghiệm người dùng mượt mà và luôn sẵn sàng đón nhận cơ hội thực tập, dự án thực tế để nâng cao chuyên môn.`,
            pillarWebTitle: 'Web Full-Stack',
            pillarWebStack: 'React · ASP.NET Core · SQL Server',
            pillarGameTitle: 'Game Development',
            pillarGameStack: 'Unity 2D · C# · Design Patterns',
            ctaProjects: 'Khám phá Dự án',
            ctaContact: 'Liên hệ hợp tác',
            skillsTitle: 'Skills',
            skillsSubtitle: 'Bộ công nghệ nền tảng phục vụ xây dựng hệ thống Web Full-Stack hoàn chỉnh, trò chơi 2D trên Unity và ứng dụng đa nền tảng.',
            frontEnd: 'Front-End & Web UI',
            backEndDb: 'Back-End, API & Database',
            gameMobileTitle: 'Game & Desktop Development',
            toolsSoftSkills: 'Công cụ & Kỹ năng mềm',
            teamwork: 'Teamwork',
            projectsTitle: 'Featured Projects',
            projectsSubtitle: 'Các sản phẩm tiêu biểu kết hợp hai mảng trọng tâm: Hệ thống Web Full-Stack / Ứng dụng .NET và Game Unity 2D.',
            btnDetails: 'Chi tiết',
            btnSource: 'GitHub',
            btnSourceStage: 'GitHub',
            btnLiveDemo: 'Demo',
            btnBackend: 'API Backend',
            modalHighlightsTitle: 'Điểm nổi bật kỹ thuật',
            modalTechTitle: 'Công nghệ sử dụng',
            myCvVn: 'CV (VN)',
            myCvEng: 'CV (EN)',
            footerText: '&copy; 2026 Nguyễn Đức Long. All rights reserved.',
            categories: {
                web: 'Web Full-Stack',
                game: 'Game Unity',
                desktop: 'Desktop .NET'
            }
        },
        vn: {
            siteSlogan: 'Lập trình viên Web Full-Stack & Game',
            navabout: 'Về Tôi',
            navskill: 'Kỹ Năng',
            navproject: 'Dự Án',
            aboutMeTitle: 'Về Tôi',
            introRole: 'Lập trình viên Web Full-Stack & Game Unity',
            introMeta: 'Công nghệ Phần mềm · Học viện Nông nghiệp Việt Nam · Hà Nội',
            introDesc: `Tôi là sinh viên chuyên ngành Công nghệ Phần mềm tại Học viện Nông nghiệp Việt Nam, phát triển song song hai mảng: <strong>Web Full-Stack</strong> (React, ASP.NET Core Web API, SQL Server) và <strong>Game 2D</strong> trên Unity &amp; C#.<br>
                        Tôi chú trọng kiến trúc mã nguồn rõ ràng, trải nghiệm người dùng mượt mà và luôn sẵn sàng đón nhận cơ hội thực tập, dự án thực tế để nâng cao chuyên môn.`,
            pillarWebTitle: 'Web Full-Stack',
            pillarWebStack: 'React · ASP.NET Core · SQL Server',
            pillarGameTitle: 'Phát triển Game',
            pillarGameStack: 'Unity 2D · C# · Design Patterns',
            ctaProjects: 'Khám phá Dự án',
            ctaContact: 'Liên hệ hợp tác',
            skillsTitle: 'Kỹ Năng',
            skillsSubtitle: 'Bộ công nghệ nền tảng phục vụ xây dựng hệ thống Web Full-Stack hoàn chỉnh, trò chơi 2D trên Unity và ứng dụng đa nền tảng.',
            frontEnd: 'Front-End & Giao diện Web',
            backEndDb: 'Back-End, API & Cơ sở dữ liệu',
            gameMobileTitle: 'Phát triển Game & Desktop',
            toolsSoftSkills: 'Công cụ & Kỹ năng mềm',
            teamwork: 'Làm việc nhóm',
            projectsTitle: 'Dự Án Nổi Bật',
            projectsSubtitle: 'Tuyển tập 3 dự án tiêu biểu theo hai hướng phát triển chính: Hệ thống Web Full-Stack / Desktop .NET và Game Unity 2D.',
            btnDetails: 'Chi tiết',
            btnSource: 'GitHub',
            btnSourceStage: 'GitHub',
            btnLiveDemo: 'Demo',
            btnBackend: 'API Backend',
            modalHighlightsTitle: 'Điểm nổi bật kỹ thuật',
            modalTechTitle: 'Công nghệ sử dụng',
            myCvVn: 'CV Việt',
            myCvEng: 'CV Anh',
            footerText: '&copy; 2026 Nguyễn Đức Long. Đã đăng ký bản quyền.',
            categories: {
                web: 'Web Full-Stack',
                game: 'Game Unity',
                desktop: 'Phần mềm .NET'
            }
        },
        en: {
            siteSlogan: 'Full-Stack Web & Game Developer',
            navabout: 'About Me',
            navskill: 'Skills',
            navproject: 'Projects',
            aboutMeTitle: 'About Me',
            introRole: 'Full-Stack Web & Unity Game Developer',
            introMeta: 'Software Engineering · Vietnam National University of Agriculture · Hanoi',
            introDesc: `I'm a Software Engineering student at Vietnam National University of Agriculture building across two core crafts: <strong>Full-Stack Web Systems</strong> (React, ASP.NET Core Web API, SQL Server) and <strong>2D Indie Games</strong> in Unity &amp; C#.<br>
                        I care deeply about clean architecture, fluid user interaction, and hands-on engineering opportunities where I can grow and deliver real value.`,
            pillarWebTitle: 'Full-Stack Web',
            pillarWebStack: 'React · ASP.NET Core · SQL Server',
            pillarGameTitle: 'Game Development',
            pillarGameStack: 'Unity 2D · C# · Design Patterns',
            ctaProjects: 'Explore Projects',
            ctaContact: 'Get in Touch',
            skillsTitle: 'Skills',
            skillsSubtitle: 'Core technologies spanning full-stack web architecture, Unity 2D gameplay engineering, and cross-platform software.',
            frontEnd: 'Front-End & Web UI',
            backEndDb: 'Back-End, API & Database',
            gameMobileTitle: 'Game & Desktop Development',
            toolsSoftSkills: 'Tools & Soft Skills',
            teamwork: 'Teamwork',
            projectsTitle: 'Featured Projects',
            projectsSubtitle: 'Selected projects spanning Full-Stack Web Systems, .NET Desktop Software, and Unity 2D Game Development.',
            btnDetails: 'Details',
            btnSource: 'GitHub',
            btnSourceStage: 'GitHub',
            btnLiveDemo: 'Live Demo',
            btnBackend: 'Backend API',
            modalHighlightsTitle: 'Key Technical Highlights',
            modalTechTitle: 'Tech Stack',
            myCvVn: 'CV (VN)',
            myCvEng: 'CV (EN)',
            footerText: '&copy; 2026 Nguyễn Đức Long. All rights reserved.',
            categories: {
                web: 'Full-Stack Web',
                game: 'Unity Game',
                desktop: '.NET Desktop'
            }
        }
    };

    /* ==========================================================================
       2. CURATED 3-PROJECT CATALOG
       ========================================================================== */
    const projectsData = [
        {
            id: 'vnuacare',
            category: 'web',
            year: '2026',
            image: './assets/img/projects/vnuacare.png',
            stackSummary: 'React · ASP.NET Core · Docker',
            links: {
                primary: { url: 'https://github.com/ducklong0210/VnuaCare-UI', type: 'source', labelKey: 'btnSource' },
                extra: { url: 'https://github.com/ducklong0210/VnuaCare-API', icon: 'fas fa-server', labelKey: 'btnBackend' }
            },
            tech: [
                { name: 'React', icon: 'devicon-react-original colored' },
                { name: 'Vite', icon: 'devicon-vitejs-plain colored' },
                { name: 'ASP.NET Core', icon: 'devicon-dotnetcore-plain colored' },
                { name: 'C#', icon: 'devicon-csharp-plain colored' },
                { name: 'SQL Server', icon: 'devicon-microsoftsqlserver-plain colored' },
                { name: 'Docker', icon: 'devicon-docker-plain colored' }
            ],
            copy: {
                default: {
                    shortTitle: 'VnuaCare',
                    title: 'VnuaCare — Quản Lý Sức Khỏe VNUA',
                    desc: 'Hệ thống web full-stack quản lý và theo dõi hồ sơ khám sức khỏe định kỳ cho cán bộ, giảng viên. Xây dựng bằng ASP.NET Core Web API (CQRS, MediatR, EF Core), SQL Server, React + Vite và đóng gói Docker Compose.',
                    highlights: [
                        'Kiến trúc backend phân tầng áp dụng CQRS & MediatR, tách biệt DbContext đọc/ghi và caching dữ liệu danh mục.',
                        'Xác thực JWT, phân quyền RBAC và ghi nhật ký thay đổi tự động (audit logging) qua EF Core Interceptors.',
                        'Quản lý hồ sơ đa chuyên khoa, xuất báo cáo QuestPDF, cảnh báo email MailKit, nhập hàng loạt và triển khai Docker Compose.'
                    ]
                },
                vn: {
                    shortTitle: 'VnuaCare',
                    title: 'VnuaCare — Quản Lý Sức Khỏe VNUA',
                    desc: 'Hệ thống web full-stack quản lý và theo dõi hồ sơ khám sức khỏe định kỳ cho cán bộ, giảng viên. Xây dựng bằng ASP.NET Core Web API (CQRS, MediatR, EF Core), SQL Server, React + Vite và đóng gói Docker Compose.',
                    highlights: [
                        'Kiến trúc backend phân tầng áp dụng CQRS & MediatR, tách biệt DbContext đọc/ghi và caching dữ liệu danh mục.',
                        'Xác thực JWT, phân quyền RBAC và tự động ghi nhật ký chỉnh sửa (audit logging) qua EF Core Interceptors.',
                        'Quản lý hồ sơ đa chuyên khoa, xuất báo cáo QuestPDF, gửi email cảnh báo MailKit, nhập dữ liệu hàng loạt và Docker Compose.'
                    ]
                },
                en: {
                    shortTitle: 'VnuaCare',
                    title: 'VnuaCare — Staff Health Records System',
                    desc: 'A full-stack web system for managing and tracking periodic health examination records for staff and faculty members, built with ASP.NET Core Web API (CQRS, MediatR, EF Core), SQL Server, React + Vite, and Docker Compose.',
                    highlights: [
                        'Layered backend using CQRS & MediatR with separate read/write DbContexts and caching for reference data.',
                        'JWT authentication, role-based access control (RBAC), and automated audit logging via EF Core Interceptors.',
                        'Multi-specialty health records, QuestPDF reports, MailKit email alerts, bulk staff import, and Docker Compose deployment.'
                    ]
                }
            }
        },
        {
            id: 'dark-elf',
            category: 'game',
            year: '2026',
            image: './assets/img/projects/dark-elf.jpg',
            stackSummary: 'Unity 2D · C# · Design Patterns',
            links: {
                primary: { url: 'https://github.com/ducklong0210/Dark-Elf', type: 'source', labelKey: 'btnSource' }
            },
            tech: [
                { name: 'Unity 2D', icon: 'devicon-unity-plain' },
                { name: 'C#', icon: 'devicon-csharp-plain colored' },
                { name: 'ShaderLab / HLSL', icon: 'fas fa-wand-magic-sparkles' }
            ],
            copy: {
                default: {
                    shortTitle: 'Dark-Elf 2D',
                    title: "The Dark Elf's Descent",
                    desc: 'Trò chơi hành động nhập vai đi cảnh 2D (Mobile & PC) xây dựng trên Unity và C# với nhiều bản đồ, chiến đấu quái vật, thu thập xu cùng âm thanh và hiệu ứng đồng bộ theo nhịp nhạc.',
                    highlights: [
                        'Cấu trúc module gameplay C# theo OOP, áp dụng State Machine, Singleton Pattern và các Design Patterns.',
                        'Giao diện và luồng chơi hoàn chỉnh: Start, Pause, tùy chỉnh âm thanh, túi đồ, cửa hàng và lưu tiến trình.',
                        'Chuyển màn liền mạch (Launch, Loading, MenuNew, MapMain, Map1–Map3) tối ưu cho cả Mobile & PC.'
                    ]
                },
                vn: {
                    shortTitle: 'Dark-Elf 2D',
                    title: "The Dark Elf's Descent",
                    desc: 'Trò chơi hành động nhập vai đi cảnh 2D (Mobile & PC) xây dựng trên Unity và C# với nhiều bản đồ, chiến đấu quái vật, thu thập xu cùng âm thanh và hiệu ứng đồng bộ theo nhịp nhạc.',
                    highlights: [
                        'Cấu trúc mã nguồn gameplay C# theo OOP, áp dụng State Machine, Singleton Pattern và các Design Patterns.',
                        'Giao diện và luồng chơi hoàn chỉnh: Start, Pause, tùy chỉnh âm thanh, túi đồ, cửa hàng và lưu dữ liệu.',
                        'Chuyển cảnh liền mạch qua các màn chơi và tối ưu trải nghiệm trên cả Mobile lẫn PC.'
                    ]
                },
                en: {
                    shortTitle: 'Dark-Elf 2D',
                    title: "The Dark Elf's Descent",
                    desc: 'A 2D action-platformer RPG (Mobile & PC) built with Unity and C#, featuring multi-map combat, coin collection, inventory & shop systems, and audio/visual effects synchronized with the music.',
                    highlights: [
                        'Modular C# gameplay architecture applying OOP, State Machine, Singleton Pattern, and Design Patterns.',
                        'Complete UI and game loop including Start/Pause menus, audio customization, inventory, and save persistence.',
                        'Smooth multi-scene progression (Launch, Loading, MenuNew, MapMain, Map1–Map3) targeting Mobile & PC.'
                    ]
                }
            }
        },
        {
            id: 'qlbansach',
            category: 'desktop',
            year: '2026',
            image: './assets/img/jpg/app-books.jpg',
            stackSummary: 'C# · WinForms · SQL Server',
            links: {
                primary: { url: 'https://github.com/ducklong0210/QLBanSach', type: 'source', labelKey: 'btnSource' }
            },
            tech: [
                { name: 'C#', icon: 'devicon-csharp-plain colored' },
                { name: '.NET WinForms', icon: 'devicon-windows8-plain colored' },
                { name: 'SQL Server', icon: 'devicon-microsoftsqlserver-plain colored' }
            ],
            copy: {
                default: {
                    shortTitle: 'QLBanSach',
                    title: 'App Books — Quản Lý Bán Sách (.NET)',
                    desc: 'Ứng dụng desktop Windows Forms phát triển bằng C# (.NET Framework) kết nối SQL Server, hỗ trợ quản lý kho sách, khách hàng, đơn hàng và thống kê doanh thu với giao diện trực quan.',
                    highlights: [
                        'Quản lý đầy đủ danh mục sách, thông tin khách hàng và lịch sử đơn hàng.',
                        'Tích hợp đăng nhập phân quyền, tìm kiếm nhanh và báo cáo doanh thu trực quan.',
                        'Kết nối cơ sở dữ liệu SQL Server ổn định qua App.config.'
                    ]
                },
                vn: {
                    shortTitle: 'QLBanSach',
                    title: 'Ứng Dụng Quản Lý Bán Sách (QLBanSach)',
                    desc: 'Ứng dụng desktop Windows Forms phát triển bằng C# (.NET Framework) kết nối SQL Server, hỗ trợ quản lý kho sách, khách hàng, đơn hàng và thống kê doanh thu với giao diện trực quan.',
                    highlights: [
                        'Quản lý đồng bộ đầu sách, khách hàng, giỏ hàng và hóa đơn bán hàng.',
                        'Có màn hình đăng nhập bảo mật, tìm kiếm nhanh và thống kê doanh thu.',
                        'Kết nối cơ sở dữ liệu SQL Server cấu hình linh hoạt trên Windows.'
                    ]
                },
                en: {
                    shortTitle: 'Book Store App',
                    title: 'QLBanSach — Bookstore Management App',
                    desc: 'A C# .NET Windows Forms desktop application backed by SQL Server for managing bookstore inventory, customers, orders, and sales analytics through a clean user interface.',
                    highlights: [
                        'End-to-end management of book catalog, customer records, and sales orders.',
                        'Includes secure sign-in workflow, quick search, and revenue reporting.',
                        'Configurable SQL Server database integration built for Windows desktops.'
                    ]
                }
            }
        }
    ];

    /* ==========================================================================
       3. STATE & DOM REFERENCES
       ========================================================================== */
    const state = {
        lang: 'default',
        activeIndex: 0,
        autoplay: !prefersReducedMotion,
        autoplayDuration: 6200,
        isStageHovered: false,
        isStageVisible: true,
        modalOpen: false,
        modalIndex: 0,
        lastFocusedEl: null
    };

    let autoplayTimerId = null;
    let isAnimatingStage = false;
    let stageAnimTimer = null;

    const els = {
        siteContent: document.querySelector('.site-content'),
        header: document.querySelector('.main-header'),
        scrollBar: document.getElementById('scroll-progress-bar'),
        curtain: document.getElementById('section-curtain'),
        langSelect: document.getElementById('lang-select'),
        navToggle: document.querySelector('.nav-toggle'),
        mainNav: document.querySelector('.main-nav'),
        navLinks: document.querySelectorAll('.main-nav .nav-link[data-section]'),

        stage: document.getElementById('project-stage'),
        stageViewport: document.getElementById('stage-media-viewport'),
        stageLayerPrev: document.getElementById('stage-layer-prev'),
        stageLayerCurr: document.getElementById('stage-layer-curr'),
        stageCurrImg: document.getElementById('stage-curr-img'),
        stageCounter: document.getElementById('stage-counter'),
        stageCategory: document.getElementById('stage-category'),
        stageYear: document.getElementById('stage-year'),
        stageInfoInner: document.getElementById('stage-info-inner'),
        stageTitle: document.getElementById('stage-title'),
        stageDesc: document.getElementById('stage-desc'),
        stageHighlights: document.getElementById('stage-highlights'),
        stageTechList: document.getElementById('stage-tech-list'),
        stageActions: document.getElementById('stage-actions'),
        stagePrevBtn: document.getElementById('stage-prev-btn'),
        stageNextBtn: document.getElementById('stage-next-btn'),
        stageAutoplayBtn: document.getElementById('stage-autoplay-btn'),
        stageProgressFill: document.getElementById('stage-progress-fill'),
        stageFilmstrip: document.getElementById('stage-filmstrip'),

        modal: document.getElementById('project-modal'),
        modalDialog: document.getElementById('project-modal-dialog'),
        modalContent: document.getElementById('modal-scene-content'),
        modalCloseBtn: document.getElementById('modal-close-btn'),
        modalPrevBtn: document.getElementById('modal-prev-btn'),
        modalNextBtn: document.getElementById('modal-next-btn'),
        modalImg: document.getElementById('modal-img'),
        modalCounter: document.getElementById('modal-counter'),
        modalCat: document.getElementById('modal-cat'),
        modalYear: document.getElementById('modal-year'),
        modalTitle: document.getElementById('modal-title'),
        modalDesc: document.getElementById('modal-desc'),
        modalHighlights: document.getElementById('modal-highlights'),
        modalTech: document.getElementById('modal-tech'),
        modalActions: document.getElementById('modal-actions')
    };

    const getCopy = () => uiCopy[state.lang] || uiCopy.default;
    const getProjectCopy = (project) => project.copy[state.lang] || project.copy.default;

    /* ==========================================================================
       4. FULL-WIDTH 3-TAB PROJECT SWITCHER
       ========================================================================== */
    function renderFilmstrip() {
        if (!els.stageFilmstrip) return;
        const copy = getCopy();
        const fragment = document.createDocumentFragment();
        projectsData.forEach((project, idx) => {
            const pCopy = getProjectCopy(project);
            const catLabel = (copy.categories && copy.categories[project.category]) || project.category;
            const num = String(idx + 1).padStart(2, '0');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'filmstrip-item' + (idx === state.activeIndex ? ' is-active' : '');
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', idx === state.activeIndex ? 'true' : 'false');
            btn.dataset.index = String(idx);
            btn.innerHTML = `
                <div class="filmstrip-thumb">
                    <img src="${project.image}" alt="${pCopy.title}" loading="lazy" />
                </div>
                <div class="filmstrip-meta">
                    <span class="filmstrip-kicker">${num} · ${catLabel}</span>
                    <span class="filmstrip-label">${pCopy.shortTitle}</span>
                    <span class="filmstrip-stack">${project.stackSummary}</span>
                </div>
            `;
            btn.addEventListener('click', () => {
                if (idx === state.activeIndex) return;
                const dir = idx > state.activeIndex ? 'next' : 'prev';
                goToScene(idx, dir);
            });
            fragment.appendChild(btn);
        });
        els.stageFilmstrip.innerHTML = '';
        els.stageFilmstrip.appendChild(fragment);
    }

    function updateFilmstripActive() {
        if (!els.stageFilmstrip) return;
        const items = els.stageFilmstrip.querySelectorAll('.filmstrip-item');
        items.forEach((item, idx) => {
            const active = idx === state.activeIndex;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-selected', active ? 'true' : 'false');
        });
    }

    /* ==========================================================================
       5. SIGNATURE CINEMA STAGE TRANSITION (1 HIỆU ỨNG MƯỢT THUẦN GPU)
       ========================================================================== */
    function renderStageContent(index, animateDirection = null) {
        const project = projectsData[index];
        const copy = getCopy();
        const pCopy = getProjectCopy(project);

        const currNum = String(index + 1).padStart(2, '0');
        const totalNum = String(projectsData.length).padStart(2, '0');
        els.stageCounter.textContent = `${currNum} / ${totalNum}`;
        els.stageCategory.textContent = copy.categories[project.category] || project.category;
        els.stageYear.textContent = project.year;

        els.stageCurrImg.src = project.image;
        els.stageCurrImg.alt = pCopy.title;

        els.stageTitle.textContent = pCopy.title;
        els.stageDesc.textContent = pCopy.desc;
        els.stageHighlights.innerHTML = pCopy.highlights
            .map((item) => `<li><i class="fas fa-angle-right" aria-hidden="true"></i><span>${item}</span></li>`)
            .join('');

        els.stageTechList.innerHTML = project.tech
            .map((t) => `<span class="stage-tech-pill"><i class="${t.icon}" aria-hidden="true"></i> ${t.name}</span>`)
            .join('');

        const primaryIcon = project.links.primary.type === 'demo' ? 'fas fa-arrow-up-right-from-square' : 'fab fa-github';
        const primaryStageLabel = project.links.primary.labelKey === 'btnSource' ? copy.btnSourceStage : copy[project.links.primary.labelKey];
        let actionsHtml = `
            <a class="stage-btn stage-btn-primary" target="_blank" rel="noopener noreferrer" href="${project.links.primary.url}">
                <i class="${primaryIcon}" aria-hidden="true"></i>
                <span>${primaryStageLabel}</span>
            </a>
        `;
        if (project.links.extra) {
            actionsHtml += `
                <a class="stage-btn stage-btn-ghost" target="_blank" rel="noopener noreferrer" href="${project.links.extra.url}">
                    <i class="${project.links.extra.icon}" aria-hidden="true"></i>
                    <span>${copy[project.links.extra.labelKey]}</span>
                </a>
            `;
        }
        actionsHtml += `
            <button type="button" class="stage-btn stage-btn-secondary" id="stage-open-modal-btn">
                <i class="fas fa-expand" aria-hidden="true"></i>
                <span>${copy.btnDetails}</span>
            </button>
        `;
        els.stageActions.innerHTML = actionsHtml;

        const openBtn = document.getElementById('stage-open-modal-btn');
        if (openBtn) {
            openBtn.addEventListener('click', () => openModal(index, openBtn));
        }

        if (animateDirection && !prefersReducedMotion) {
            els.stageInfoInner.classList.remove('is-entering-next', 'is-entering-prev');
            void els.stageInfoInner.offsetWidth;
            els.stageInfoInner.classList.add(animateDirection === 'next' ? 'is-entering-next' : 'is-entering-prev');
        }

        updateFilmstripActive();
    }

    function clearStageAnimationClasses() {
        const classes = Array.from(els.stageViewport.classList).filter((c) => c.startsWith('anim-') || c === 'is-animating');
        classes.forEach((c) => els.stageViewport.classList.remove(c));
    }

    function goToScene(nextIndex, direction = 'next') {
        const total = projectsData.length;
        const normalized = ((nextIndex % total) + total) % total;
        if (normalized === state.activeIndex && !isAnimatingStage) return;

        const prevProject = projectsData[state.activeIndex];

        state.activeIndex = normalized;
        resetAutoplayClock();

        if (prefersReducedMotion) {
            renderStageContent(normalized, null);
            return;
        }

        const prevImgEl = els.stageLayerPrev.querySelector('img');
        if (prevImgEl) prevImgEl.src = prevProject.image;

        clearStageAnimationClasses();
        if (stageAnimTimer) clearTimeout(stageAnimTimer);

        renderStageContent(normalized, direction);

        void els.stageViewport.offsetWidth;
        isAnimatingStage = true;
        els.stageViewport.classList.add('is-animating', `anim-cinema-${direction}`);

        stageAnimTimer = setTimeout(() => {
            clearStageAnimationClasses();
            isAnimatingStage = false;
        }, 840);
    }

    /* ==========================================================================
       6. AUTOPLAY SCHEDULER (Thuần CSS GPU progress bar — 0 vòng lặp rAF)
       ========================================================================== */
    function updateAutoplayButtonUI() {
        if (!els.stageAutoplayBtn) return;
        els.stageAutoplayBtn.setAttribute('aria-pressed', state.autoplay ? 'true' : 'false');
        els.stageAutoplayBtn.setAttribute('aria-label', state.autoplay ? 'Pause auto scene transition' : 'Resume auto scene transition');
        els.stageAutoplayBtn.innerHTML = state.autoplay
            ? '<i class="fas fa-pause" aria-hidden="true"></i>'
            : '<i class="fas fa-play" aria-hidden="true"></i>';
    }

    function canAutoplayRun() {
        return state.autoplay && !state.isStageHovered && state.isStageVisible && !state.modalOpen && !document.hidden && !prefersReducedMotion;
    }

    function resetAutoplayClock() {
        if (autoplayTimerId) {
            clearTimeout(autoplayTimerId);
            autoplayTimerId = null;
        }
        if (els.stageProgressFill) {
            els.stageProgressFill.classList.remove('is-running', 'is-paused');
            if (canAutoplayRun()) {
                void els.stageProgressFill.offsetWidth;
                els.stageProgressFill.classList.add('is-running');
            }
        }
        if (canAutoplayRun()) {
            autoplayTimerId = setTimeout(() => {
                if (canAutoplayRun()) goToScene(state.activeIndex + 1, 'next');
            }, state.autoplayDuration);
        }
    }

    function syncAutoplayState() {
        if (canAutoplayRun()) {
            resetAutoplayClock();
        } else {
            if (autoplayTimerId) {
                clearTimeout(autoplayTimerId);
                autoplayTimerId = null;
            }
            if (els.stageProgressFill) {
                els.stageProgressFill.classList.add('is-paused');
            }
        }
    }

    /* ==========================================================================
       7. PROJECT SCENE INSPECTOR MODAL
       ========================================================================== */
    function populateModal(index, direction = null) {
        const project = projectsData[index];
        const copy = getCopy();
        const pCopy = getProjectCopy(project);

        els.modalImg.src = project.image;
        els.modalImg.alt = pCopy.title;
        els.modalCounter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(projectsData.length).padStart(2, '0')}`;
        els.modalCat.textContent = copy.categories[project.category] || project.category;
        els.modalYear.textContent = project.year;
        els.modalTitle.textContent = pCopy.title;
        els.modalDesc.textContent = pCopy.desc;

        els.modalHighlights.innerHTML = pCopy.highlights
            .map((h) => `<li><i class="fas fa-angle-right" aria-hidden="true"></i><span>${h}</span></li>`)
            .join('');

        els.modalTech.innerHTML = project.tech
            .map((t) => `<span class="modal-tech-pill"><i class="${t.icon}" aria-hidden="true"></i> ${t.name}</span>`)
            .join('');

        const primaryIcon = project.links.primary.type === 'demo' ? 'fas fa-arrow-up-right-from-square' : 'fab fa-github';
        const primaryModalLabel = project.links.primary.labelKey === 'btnSource' ? copy.btnSourceStage : copy[project.links.primary.labelKey];
        let linksHtml = `
            <a class="modal-action-link is-primary" target="_blank" rel="noopener noreferrer" href="${project.links.primary.url}">
                <i class="${primaryIcon}" aria-hidden="true"></i>
                <span>${primaryModalLabel}</span>
            </a>
        `;
        if (project.links.extra) {
            linksHtml += `
                <a class="modal-action-link is-secondary" target="_blank" rel="noopener noreferrer" href="${project.links.extra.url}">
                    <i class="${project.links.extra.icon}" aria-hidden="true"></i>
                    <span>${copy[project.links.extra.labelKey]}</span>
                </a>
            `;
        }
        els.modalActions.innerHTML = linksHtml;

        if (direction && !prefersReducedMotion) {
            els.modalContent.classList.remove('is-switching-next', 'is-switching-prev');
            void els.modalContent.offsetWidth;
            els.modalContent.classList.add(direction === 'next' ? 'is-switching-next' : 'is-switching-prev');
        }
    }

    function openModal(index, triggerEl) {
        state.modalIndex = index;
        state.modalOpen = true;
        state.lastFocusedEl = triggerEl || document.activeElement;
        syncAutoplayState();

        populateModal(index);
        els.modal.hidden = false;
        els.modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        requestAnimationFrame(() => {
            els.modal.classList.add('is-open');
            els.modalCloseBtn.focus();
        });
    }

    function closeModal() {
        if (!state.modalOpen) return;
        state.modalOpen = false;
        syncAutoplayState();
        els.modal.classList.remove('is-open');
        els.modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';

        setTimeout(() => {
            if (!state.modalOpen) els.modal.hidden = true;
        }, prefersReducedMotion ? 0 : 280);

        if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
            state.lastFocusedEl.focus();
        }
    }

    function stepModal(delta) {
        const total = projectsData.length;
        state.modalIndex = ((state.modalIndex + delta) % total + total) % total;
        populateModal(state.modalIndex, delta > 0 ? 'next' : 'prev');
        goToScene(state.modalIndex, delta > 0 ? 'next' : 'prev');
    }

    /* ==========================================================================
       8. LANGUAGE SWITCHER WITH SMOOTH CROSSFADE
       ========================================================================== */
    function updateLanguage(lang, animate = true) {
        state.lang = uiCopy[lang] ? lang : 'default';
        const data = getCopy();

        const applyUpdates = () => {
            document.querySelectorAll('[data-i18n]').forEach((el) => {
                const key = el.getAttribute('data-i18n');
                if (data[key] !== undefined) el.textContent = data[key];
            });
            document.querySelectorAll('[data-i18n-html]').forEach((el) => {
                const key = el.getAttribute('data-i18n-html');
                if (data[key] !== undefined) el.innerHTML = data[key];
            });

            renderStageContent(state.activeIndex);
            renderFilmstrip();
            if (state.modalOpen) populateModal(state.modalIndex);
        };

        if (!animate || prefersReducedMotion) {
            applyUpdates();
            return;
        }

        els.siteContent.classList.add('is-lang-switching');
        setTimeout(() => {
            applyUpdates();
            requestAnimationFrame(() => {
                els.siteContent.classList.remove('is-lang-switching');
            });
        }, 140);
    }

    /* ==========================================================================
       9. SECTION SCENE CURTAIN, SCROLL PROGRESS & INTERSECTION OBSERVERS
       ========================================================================== */
    function triggerSectionCurtain(targetId) {
        const target = document.getElementById(targetId);
        if (!target) return;

        if (!prefersReducedMotion && els.curtain) {
            els.curtain.classList.remove('is-sweeping');
            void els.curtain.offsetWidth;
            els.curtain.classList.add('is-sweeping');
        }

        target.classList.remove('is-nav-arrived');
        setTimeout(() => {
            target.classList.add('is-nav-arrived');
        }, 220);
    }

    function updateScrollTelemetry() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

        if (els.scrollBar) {
            els.scrollBar.style.transform = `scaleX(${progress.toFixed(4)})`;
        }
        if (els.header) {
            els.header.classList.toggle('is-scrolled', scrollTop > 24);
        }
        const backToTop = document.getElementById('back-to-top');
        if (backToTop) {
            backToTop.classList.toggle('is-visible', scrollTop > 420);
        }
    }

    function setupObservers() {
        if (!('IntersectionObserver' in window)) {
            document.querySelectorAll('.reveal-card, .reveal-stagger').forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const revealObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        document.querySelectorAll('.reveal-card, .reveal-stagger').forEach((el) => revealObserver.observe(el));

        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.id;
                    els.navLinks.forEach((link) => {
                        link.classList.toggle('active', link.dataset.section === id);
                    });
                });
            },
            { threshold: 0.32 }
        );
        document.querySelectorAll('.scene-section').forEach((sec) => sectionObserver.observe(sec));

        if (els.stage) {
            const stageVisibilityObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        state.isStageVisible = entry.isIntersecting;
                        syncAutoplayState();
                    });
                },
                { threshold: 0.15 }
            );
            stageVisibilityObserver.observe(els.stage);
        }

        setTimeout(() => {
            document.querySelectorAll('.reveal-card:not(.is-visible), .reveal-stagger:not(.is-visible)').forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight * 1.15) el.classList.add('is-visible');
            });
        }, 700);
    }

    /* ==========================================================================
       10. EVENT WIRING
       ========================================================================== */
    els.stagePrevBtn.addEventListener('click', () => goToScene(state.activeIndex - 1, 'prev'));
    els.stageNextBtn.addEventListener('click', () => goToScene(state.activeIndex + 1, 'next'));

    let justSwiped = false;
    els.stageViewport.addEventListener('click', () => {
        if (justSwiped) return;
        openModal(state.activeIndex, els.stageViewport);
    });

    let touchStartX = 0;
    let touchStartY = 0;
    els.stageViewport.addEventListener('touchstart', (e) => {
        if (!e.touches || !e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    els.stageViewport.addEventListener('touchend', (e) => {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            justSwiped = true;
            setTimeout(() => { justSwiped = false; }, 350);
            goToScene(state.activeIndex + (dx < 0 ? 1 : -1), dx < 0 ? 'next' : 'prev');
        }
    }, { passive: true });

    els.stage.addEventListener('mouseenter', () => { state.isStageHovered = true; syncAutoplayState(); });
    els.stage.addEventListener('mouseleave', () => { state.isStageHovered = false; syncAutoplayState(); });
    els.stage.addEventListener('focusin', () => { state.isStageHovered = true; syncAutoplayState(); });
    els.stage.addEventListener('focusout', () => { state.isStageHovered = false; syncAutoplayState(); });
    document.addEventListener('visibilitychange', syncAutoplayState);

    els.stageAutoplayBtn.addEventListener('click', () => {
        state.autoplay = !state.autoplay;
        updateAutoplayButtonUI();
        syncAutoplayState();
    });

    els.modalCloseBtn.addEventListener('click', closeModal);
    els.modalPrevBtn.addEventListener('click', () => stepModal(-1));
    els.modalNextBtn.addEventListener('click', () => stepModal(1));
    els.modal.addEventListener('click', (e) => {
        if (e.target === els.modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (state.modalOpen) {
            if (e.key === 'Escape') closeModal();
            else if (e.key === 'ArrowRight') stepModal(1);
            else if (e.key === 'ArrowLeft') stepModal(-1);
            return;
        }
        if (els.stage.contains(document.activeElement)) {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                goToScene(state.activeIndex + 1, 'next');
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goToScene(state.activeIndex - 1, 'prev');
            }
        }
    });

    els.navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            triggerSectionCurtain(link.dataset.section);
            if (els.mainNav.classList.contains('active')) {
                els.mainNav.classList.remove('active');
                els.navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    document.querySelectorAll('[data-section-jump]').forEach((jumpLink) => {
        jumpLink.addEventListener('click', () => {
            triggerSectionCurtain(jumpLink.getAttribute('data-section-jump'));
        });
    });

    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    els.navToggle.addEventListener('click', () => {
        const isOpen = els.mainNav.classList.toggle('active');
        els.navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    els.langSelect.addEventListener('change', (e) => {
        updateLanguage(e.target.value, true);
    });

    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
            updateScrollTelemetry();
            scrollTicking = false;
        });
    }, { passive: true });

    /* ==========================================================================
       11. BOOTSTRAP
       ========================================================================== */
    updateLanguage('default', false);
    updateAutoplayButtonUI();
    updateScrollTelemetry();
    setupObservers();
    resetAutoplayClock();
});
