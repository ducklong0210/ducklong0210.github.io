document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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
            introDesc: `Tôi là sinh viên chuyên ngành Công nghệ Phần mềm tại Học viện Nông nghiệp Việt Nam, phát triển song song hai mảng: <strong>Web Full-Stack</strong> (React, .NET RESTful API, SQL Server) và <strong>Game 2D</strong> trên Unity &amp; C#.<br>
                        Tôi chú trọng kiến trúc mã nguồn rõ ràng, trải nghiệm người dùng mượt mà và luôn sẵn sàng đón nhận cơ hội thực tập, dự án thực tế để nâng cao chuyên môn.`,
            pillarWebTitle: 'Web Full-Stack',
            pillarWebStack: 'React 19 · .NET 9 API · SQL Server',
            pillarGameTitle: 'Game Development',
            pillarGameStack: 'Unity URP 2D · C# · ShaderLab',
            ctaProjects: 'Khám phá Dự án',
            ctaContact: 'Liên hệ hợp tác',
            skillsTitle: 'Skills',
            skillsSubtitle: 'Bộ công nghệ nền tảng phục vụ xây dựng hệ thống Web Full-Stack hoàn chỉnh, trò chơi 2D trên Unity và ứng dụng đa nền tảng.',
            frontEnd: 'Front-End & Web UI',
            backEndDb: 'Back-End, API & Database',
            gameMobileTitle: 'Game & Mobile Development',
            toolsSoftSkills: 'Công cụ & Kỹ năng mềm',
            teamwork: 'Teamwork',
            communication: 'Communication',
            projectsTitle: 'Featured Projects',
            projectsSubtitle: 'Các sản phẩm thực tế kết hợp hai mảng trọng tâm: Hệ thống Web Full-Stack / Ứng dụng phần mềm và Phát triển Game Unity — kèm hiệu ứng chuyển cảnh mượt mà.',
            transitionLabel: 'Hiệu ứng:',
            modeAuto: 'Đa hiệu ứng',
            modeWipe: 'Màn quét',
            modeIris: 'Vòng mở',
            modeFlip: 'Lật 3D',
            modeZoom: 'Thu phóng',
            modeShutter: 'Màn trập',
            filterAll: 'Tất cả',
            filterGame: 'Game Unity',
            filterWeb: 'Web Full-Stack',
            filterApp: 'Desktop & Mobile',
            trackGameTitle: 'Game Development — Unity & C#',
            trackGameDesc: 'Các tựa game 2D hành động, đi cảnh và giải đố được xây dựng kiến trúc gameplay, shader và chuyển màn trên Unity.',
            trackGameCount: '3 dự án Game',
            trackWebAppTitle: 'Web Full-Stack & Ứng Dụng Phần Mềm',
            trackWebAppDesc: 'Hệ thống Web React + .NET RESTful API cùng các phần mềm quản lý trên Windows (.NET) và thiết bị di động Android.',
            trackWebAppCount: '1 Web · 3 App',
            btnDetails: 'Chi tiết',
            btnSpotlight: 'Chiếu trên sân khấu',
            btnSource: 'GitHub',
            btnSourceStage: 'Mã nguồn GitHub',
            btnLiveDemo: 'Xem bản Demo',
            btnBackend: 'Backend API',
            modalHighlightsTitle: 'Điểm nổi bật kỹ thuật',
            modalTechTitle: 'Công nghệ sử dụng',
            myCvVn: 'CV (VN)',
            myCvEng: 'CV (EN)',
            footerText: '&copy; 2026 Nguyễn Đức Long. All rights reserved.',
            categories: {
                web: 'Web Full-Stack',
                game: 'Game Unity',
                desktop: 'Desktop .NET',
                mobile: 'Mobile Android'
            },
            shortTags: {
                web: 'WEB',
                game: 'GAME',
                desktop: '.NET',
                mobile: 'APP'
            },
            effectNames: {
                wipe: 'Curtain Wipe',
                iris: 'Iris Portal',
                flip: '3D Stage Flip',
                zoom: 'Depth Zoom Blur',
                shutter: 'Cinema Shutter'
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
            introDesc: `Tôi là sinh viên chuyên ngành Công nghệ Phần mềm tại Học viện Nông nghiệp Việt Nam, phát triển song song hai mảng: <strong>Web Full-Stack</strong> (React, .NET RESTful API, SQL Server) và <strong>Game 2D</strong> trên Unity &amp; C#.<br>
                        Tôi chú trọng kiến trúc mã nguồn rõ ràng, trải nghiệm người dùng mượt mà và luôn sẵn sàng đón nhận cơ hội thực tập, dự án thực tế để nâng cao chuyên môn.`,
            pillarWebTitle: 'Web Full-Stack',
            pillarWebStack: 'React 19 · .NET 9 API · SQL Server',
            pillarGameTitle: 'Phát triển Game',
            pillarGameStack: 'Unity URP 2D · C# · ShaderLab',
            ctaProjects: 'Khám phá Dự án',
            ctaContact: 'Liên hệ hợp tác',
            skillsTitle: 'Kỹ Năng',
            skillsSubtitle: 'Bộ công nghệ nền tảng phục vụ xây dựng hệ thống Web Full-Stack hoàn chỉnh, trò chơi 2D trên Unity và ứng dụng đa nền tảng.',
            frontEnd: 'Front-End & Giao diện Web',
            backEndDb: 'Back-End, API & Cơ sở dữ liệu',
            gameMobileTitle: 'Phát triển Game & Di động',
            toolsSoftSkills: 'Công cụ & Kỹ năng mềm',
            teamwork: 'Làm việc nhóm',
            communication: 'Giao tiếp',
            projectsTitle: 'Dự Án Nổi Bật',
            projectsSubtitle: 'Tổng hợp 7 dự án thực tế chia rõ theo hai hướng phát triển chính: Hệ thống Web Full-Stack / Phần mềm và Game Unity 2D.',
            transitionLabel: 'Chuyển cảnh:',
            modeAuto: 'Đa hiệu ứng',
            modeWipe: 'Màn quét',
            modeIris: 'Vòng mở',
            modeFlip: 'Lật 3D',
            modeZoom: 'Thu phóng',
            modeShutter: 'Màn trập',
            filterAll: 'Tất cả',
            filterGame: 'Game Unity',
            filterWeb: 'Web Full-Stack',
            filterApp: 'Desktop & Mobile',
            trackGameTitle: 'Phát Triển Game — Unity & C#',
            trackGameDesc: 'Các dự án game hành động phiêu lưu, đi cảnh và xếp khối giải đố tập trung vào trải nghiệm điều khiển và hiệu ứng trên Unity.',
            trackGameCount: '3 dự án Game',
            trackWebAppTitle: 'Web Full-Stack & Hệ Thống Ứng Dụng',
            trackWebAppDesc: 'Hệ thống quản lý y tế Web Full-Stack (React 19 + .NET 9) cùng các ứng dụng nghiệp vụ trên .NET WinForms và Android.',
            trackWebAppCount: '1 Web · 3 App',
            btnDetails: 'Chi tiết',
            btnSpotlight: 'Chiếu trên sân khấu',
            btnSource: 'GitHub',
            btnSourceStage: 'Xem mã nguồn',
            btnLiveDemo: 'Trải nghiệm trực tiếp',
            btnBackend: 'API Backend',
            modalHighlightsTitle: 'Điểm nổi bật kỹ thuật',
            modalTechTitle: 'Công nghệ sử dụng',
            myCvVn: 'CV Việt',
            myCvEng: 'CV Anh',
            footerText: '&copy; 2026 Nguyễn Đức Long. Đã đăng ký bản quyền.',
            categories: {
                web: 'Web Full-Stack',
                game: 'Game Unity',
                desktop: 'Phần mềm .NET',
                mobile: 'Ứng dụng Android'
            },
            shortTags: {
                web: 'WEB',
                game: 'GAME',
                desktop: '.NET',
                mobile: 'APP'
            },
            effectNames: {
                wipe: 'Màn quét chéo',
                iris: 'Vòng mở tâm',
                flip: 'Lật không gian 3D',
                zoom: 'Thu phóng chiều sâu',
                shutter: 'Màn trập điện ảnh'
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
            introDesc: `I'm a Software Engineering student at Vietnam National University of Agriculture building across two core crafts: <strong>Full-Stack Web Systems</strong> (React, .NET RESTful API, SQL Server) and <strong>2D Indie Games</strong> in Unity &amp; C#.<br>
                        I care deeply about clean architecture, fluid user interaction, and hands-on engineering opportunities where I can grow and deliver real value.`,
            pillarWebTitle: 'Full-Stack Web',
            pillarWebStack: 'React 19 · .NET 9 API · SQL Server',
            pillarGameTitle: 'Game Development',
            pillarGameStack: 'Unity URP 2D · C# · ShaderLab',
            ctaProjects: 'Explore Projects',
            ctaContact: 'Get in Touch',
            skillsTitle: 'Skills',
            skillsSubtitle: 'Core technologies spanning full-stack web architecture, Unity 2D gameplay engineering, and cross-platform software.',
            frontEnd: 'Front-End & Web UI',
            backEndDb: 'Back-End, API & Database',
            gameMobileTitle: 'Game & Mobile Development',
            toolsSoftSkills: 'Tools & Soft Skills',
            teamwork: 'Teamwork',
            communication: 'Communication',
            projectsTitle: 'Featured Projects',
            projectsSubtitle: 'Curated across two core engineering pillars: Full-Stack Web & Application Software and Unity 2D Game Development — paired with fluid scene transitions.',
            transitionLabel: 'Transition:',
            modeAuto: 'Auto Mix',
            modeWipe: 'Curtain Wipe',
            modeIris: 'Iris Portal',
            modeFlip: '3D Flip',
            modeZoom: 'Zoom Blur',
            modeShutter: 'Shutter',
            filterAll: 'All',
            filterGame: 'Unity Games',
            filterWeb: 'Full-Stack Web',
            filterApp: 'Desktop & Mobile',
            trackGameTitle: 'Game Development — Unity & C#',
            trackGameDesc: 'Action-adventure, platformer, and puzzle titles crafted with modular gameplay systems, shaders, and level flows in Unity.',
            trackGameCount: '3 Game Titles',
            trackWebAppTitle: 'Full-Stack Web & Application Software',
            trackWebAppDesc: 'Enterprise React 19 + .NET 9 healthcare web platform alongside Windows Forms (.NET) and native Android applications.',
            trackWebAppCount: '1 Web · 3 Apps',
            btnDetails: 'Details',
            btnSpotlight: 'Focus on Stage',
            btnSource: 'GitHub',
            btnSourceStage: 'GitHub Repo',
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
                desktop: '.NET Desktop',
                mobile: 'Android Mobile'
            },
            shortTags: {
                web: 'WEB',
                game: 'GAME',
                desktop: '.NET',
                mobile: 'APP'
            },
            effectNames: {
                wipe: 'Curtain Wipe',
                iris: 'Iris Portal',
                flip: '3D Stage Flip',
                zoom: 'Depth Zoom Blur',
                shutter: 'Cinema Shutter'
            }
        }
    };

    /* ==========================================================================
       2. CURATED 7-PROJECT CATALOG (Web Fullstack + Unity Games + Desktop/Mobile)
       ========================================================================== */
    const projectsData = [
        {
            id: 'vnuacare',
            category: 'web',
            track: 'webapp',
            featuredWide: true,
            year: '2026',
            accent: '#0f766e',
            accentSoft: 'rgba(15, 118, 110, 0.34)',
            image: './assets/img/projects/vnuacare.jpg',
            webp: null,
            links: {
                primary: { url: 'https://github.com/ducklong0210/VnuaCare-UI', type: 'source', labelKey: 'btnSource' },
                extra: { url: 'https://github.com/ducklong0210/VnuaCare-API', icon: 'fas fa-server', labelKey: 'btnBackend' }
            },
            tech: [
                { name: 'React 19', icon: 'devicon-react-original colored' },
                { name: 'Vite 8', icon: 'devicon-vitejs-plain colored' },
                { name: '.NET 9 API', icon: 'devicon-dotnetcore-plain colored' },
                { name: 'C#', icon: 'devicon-csharp-plain colored' },
                { name: 'SQL Server', icon: 'devicon-microsoftsqlserver-plain colored' }
            ],
            copy: {
                default: {
                    shortTitle: 'VnuaCare',
                    title: 'VnuaCare — Quản Lý Sức Khỏe VNUA',
                    desc: 'Hệ thống web fullstack quản trị và tra cứu hồ sơ khám sức khỏe định kỳ cho cán bộ, giảng viên Học viện Nông nghiệp Việt Nam. Xây dựng bằng React 19 + Vite 8 kết nối RESTful API .NET 9 và cơ sở dữ liệu SQL Server (24 bảng).',
                    highlights: [
                        'Kiến trúc 4-Layer rõ ràng giữa VnuaCare-UI (React 19) và VnuaCare-API (.NET 9).',
                        'Xác thực JWT và phân quyền RBAC 3 lớp cho 4 vai trò người dùng.',
                        'Tự động tính BMI, đánh giá huyết áp, xếp loại sức khỏe I–V và lưu độc lập 4 tab khám chuyên môn.'
                    ]
                },
                vn: {
                    shortTitle: 'VnuaCare',
                    title: 'VnuaCare — Quản Lý Sức Khỏe VNUA',
                    desc: 'Hệ thống web fullstack quản trị và tra cứu hồ sơ khám sức khỏe định kỳ cho cán bộ, giảng viên Học viện Nông nghiệp Việt Nam. Xây dựng bằng React 19 + Vite 8 kết nối RESTful API .NET 9 và cơ sở dữ liệu SQL Server (24 bảng).',
                    highlights: [
                        'Kiến trúc 4 tầng rõ ràng giữa VnuaCare-UI (React 19) và VnuaCare-API (.NET 9).',
                        'Xác thực JWT kết hợp phân quyền RBAC 3 lớp cho 4 vai trò nghiệp vụ.',
                        'Tự động tính BMI, đánh giá huyết áp, xếp loại sức khỏe I–V và lưu độc lập 4 tab khám.'
                    ]
                },
                en: {
                    shortTitle: 'VnuaCare',
                    title: 'VnuaCare — Staff Health Records System',
                    desc: 'A fullstack healthcare management web system for periodic checkup records of Vietnam National University of Agriculture staff. Built with React 19 + Vite 8 connected to a .NET 9 RESTful API and a 24-table SQL Server database.',
                    highlights: [
                        'Clean 4-Layer architecture across VnuaCare-UI (React 19) and VnuaCare-API (.NET 9).',
                        'JWT authentication paired with 3-layer RBAC authorization across 4 distinct roles.',
                        'Auto-computed BMI & blood pressure analysis, Type I–V classification, and 4 independent clinical tabs.'
                    ]
                }
            }
        },
        {
            id: 'dark-elf',
            category: 'game',
            track: 'game',
            featuredWide: false,
            year: '2026',
            accent: '#6d28d9',
            accentSoft: 'rgba(109, 40, 217, 0.34)',
            image: './assets/img/projects/dark-elf.jpg',
            webp: null,
            links: {
                primary: { url: 'https://github.com/ducklong0210/Dark-Elf', type: 'source', labelKey: 'btnSource' }
            },
            tech: [
                { name: 'Unity', icon: 'devicon-unity-plain' },
                { name: 'C#', icon: 'devicon-csharp-plain colored' },
                { name: 'ShaderLab / HLSL', icon: 'fas fa-wand-magic-sparkles' }
            ],
            copy: {
                default: {
                    shortTitle: 'Dark Elf',
                    title: "The Dark Elf's Descent",
                    desc: 'Hành Trình Chạm Đáy Của Yêu Tinh Bóng Tối — tựa game hành động phiêu lưu xây dựng trên Unity và C# với nhiều bản đồ (Map1–Map3), hệ thống chiến đấu, kỹ năng, vũ khí, cửa hàng và hiệu ứng hình ảnh CFXR.',
                    highlights: [
                        'Cấu trúc module gameplay hoàn chỉnh: Player, Enemies, Weapons, Projectiles, Skill & Shop.',
                        'Hỗ trợ hệ thống túi đồ (Bag/Inventory), thu thập xu, lưu tiến trình DataPersistence và âm thanh.',
                        'Đa cảnh chuyển màn mượt mà (Launch, Loading, MenuNew, MapMain, Map1–Map3).'
                    ]
                },
                vn: {
                    shortTitle: 'Dark Elf',
                    title: "The Dark Elf's Descent",
                    desc: 'Hành Trình Chạm Đáy Của Yêu Tinh Bóng Tối — tựa game hành động phiêu lưu xây dựng trên Unity và C# với nhiều bản đồ (Map1–Map3), hệ thống chiến đấu, kỹ năng, vũ khí, cửa hàng và hiệu ứng hình ảnh CFXR.',
                    highlights: [
                        'Cấu trúc mã nguồn gameplay theo module: Nhân vật, Quái vật, Vũ khí, Kỹ năng và Cửa hàng.',
                        'Tích hợp túi đồ (Inventory), lưu dữ liệu DataPersistence, Joystick và quản lý âm thanh.',
                        'Chuyển cảnh liền mạch qua các màn chơi Launch, Loading, MenuNew, MapMain và Map1–Map3.'
                    ]
                },
                en: {
                    shortTitle: 'Dark Elf',
                    title: "The Dark Elf's Descent",
                    desc: 'An atmospheric 2D action-adventure indie game built with Unity and C#, featuring multi-map exploration (Map1–Map3), combat weapons, skills, inventory & shop systems, data persistence, and CFXR visual effects.',
                    highlights: [
                        'Modular C# architecture covering Player, Enemies, Weapons, Projectiles, Skills, and Shop.',
                        'Integrated Bag/Inventory UI, coin progression, DataPersistence save system, and AudioManager.',
                        'Structured scene flow across Launch, Loading, MenuNew, MapMain, and Map1–Map3.'
                    ]
                }
            }
        },
        {
            id: 'heroversion',
            category: 'game',
            track: 'game',
            featuredWide: false,
            year: '2026',
            accent: '#0369a1',
            accentSoft: 'rgba(3, 105, 161, 0.34)',
            image: './assets/img/projects/heroversion.jpg',
            webp: null,
            links: {
                primary: { url: 'https://github.com/ducklong0210/HeroVersion', type: 'source', labelKey: 'btnSource' }
            },
            tech: [
                { name: 'Unity URP 2D', icon: 'devicon-unity-plain' },
                { name: 'C#', icon: 'devicon-csharp-plain colored' },
                { name: 'ShaderLab', icon: 'fas fa-layer-group' }
            ],
            copy: {
                default: {
                    shortTitle: 'HeroVersion',
                    title: 'HeroVersion — 2D Action Platformer',
                    desc: 'Trò chơi đi cảnh 2D (Action Platformer) phát triển trên Unity URP 2D và C#, mang đến cảm giác điều khiển linh hoạt với nhiều màn chơi, nền tảng di động, kẻ địch và hệ thống chuyển màn mượt mà.',
                    highlights: [
                        'Điều khiển nhân vật mượt mà với PlayerController, phát hiện va chạm chính xác (PlayerCollision).',
                        'Cơ chế màn chơi đa dạng gồm nền tảng chuyển động (MovingPlatforms), kẻ địch và cổng NextLevel.',
                        'Tích hợp GameManager, AudioManager và Menu chuyển cảnh trên pipeline URP 2D.'
                    ]
                },
                vn: {
                    shortTitle: 'HeroVersion',
                    title: 'HeroVersion — Game Đi Cảnh 2D',
                    desc: 'Trò chơi đi cảnh 2D (Action Platformer) phát triển trên Unity URP 2D và C#, mang đến cảm giác điều khiển linh hoạt với nhiều màn chơi, nền tảng di động, kẻ địch và hệ thống chuyển màn mượt mà.',
                    highlights: [
                        'Điều khiển nhân vật nhạy bén (PlayerController) kết hợp xử lý va chạm chính xác.',
                        'Thiết kế màn chơi đa tầng với nền tảng di động (MovingPlatforms), kẻ địch và cổng qua màn.',
                        'Quản lý trạng thái game, âm thanh và menu mượt mà trên Unity URP 2D.'
                    ]
                },
                en: {
                    shortTitle: 'HeroVersion',
                    title: 'HeroVersion — 2D Action Platformer',
                    desc: 'A crisp 2D side-scrolling platformer built on Unity URP 2D and C#, featuring responsive player controls, moving platforms, enemy patrols, audio feedback, and multi-level progression.',
                    highlights: [
                        'Responsive character movement and collision handling via PlayerController & PlayerCollision.',
                        'Dynamic platforming elements including MovingPlatforms, enemies, and NextLevel portals.',
                        'Complete GameManager, AudioManager, and menu scene transitions built with URP 2D.'
                    ]
                }
            }
        },
        {
            id: 'block-puzzle',
            category: 'game',
            track: 'game',
            featuredWide: false,
            year: '2026',
            accent: '#b45309',
            accentSoft: 'rgba(180, 83, 9, 0.3)',
            image: './assets/img/projects/block-puzzle.jpg',
            webp: null,
            links: {
                primary: { url: 'https://github.com/ducklong0210/Puzzle', type: 'source', labelKey: 'btnSource' }
            },
            tech: [
                { name: 'Unity', icon: 'devicon-unity-plain' },
                { name: 'C#', icon: 'devicon-csharp-plain colored' },
                { name: 'ShaderLab', icon: 'fas fa-cubes' }
            ],
            copy: {
                default: {
                    shortTitle: 'Block Puzzle',
                    title: 'Block Puzzle — Game Xếp Khối Unity',
                    desc: 'Game giải đố xếp khối theo cơ chế Polyomino được xây dựng bằng Unity và C#. Tập trung vào thuật toán bảng lưới (Board/Cell), sinh hình khối đa dạng và phản hồi trực quan khi ghi điểm.',
                    highlights: [
                        'Thiết kế hệ thống bảng lưới Board & Cell tối ưu kiểm tra vị trí đặt khối hợp lệ.',
                        'Quản lý tập khối đa dạng thông qua cấu trúc Polyominos, Block và Blocks.',
                        'Tối ưu hiệu năng 2D với Unity URP giúp trải nghiệm kéo thả mượt mà.'
                    ]
                },
                vn: {
                    shortTitle: 'Block Puzzle',
                    title: 'Block Puzzle — Game Xếp Khối Unity',
                    desc: 'Game giải đố xếp khối theo cơ chế Polyomino được xây dựng bằng Unity và C#. Tập trung vào thuật toán bảng lưới (Board/Cell), sinh hình khối đa dạng và phản hồi trực quan khi ghi điểm.',
                    highlights: [
                        'Hệ thống bảng lưới Board & Cell xử lý kiểm tra va chạm và xóa hàng/cột chính xác.',
                        'Định nghĩa đa dạng hình khối xếp hình bằng module Polyominos, Block và Blocks.',
                        'Vận hành nhẹ, phản hồi nhanh trên Unity URP 2D.'
                    ]
                },
                en: {
                    shortTitle: 'Block Puzzle',
                    title: 'Block Puzzle — Polyomino Unity Game',
                    desc: 'A clean polyomino block-matching puzzle game developed in Unity and C#, built around a modular grid system (Board & Cell) and custom shape definitions for fluid drag-and-clear gameplay.',
                    highlights: [
                        'Grid validation and line-clearing mechanics built with clean Board & Cell scripts.',
                        'Extensible block-shape catalog powered by Polyominos, Block, and Blocks components.',
                        'Lightweight Unity URP 2D rendering for smooth, responsive puzzle interaction.'
                    ]
                }
            }
        },
        {
            id: 'qlbansach',
            category: 'desktop',
            track: 'webapp',
            featuredWide: false,
            year: '2026',
            accent: '#be123c',
            accentSoft: 'rgba(190, 18, 60, 0.3)',
            image: './assets/img/jpg/app-books.jpg',
            webp: './assets/img/webp/app-books.webp',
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
        },
        {
            id: 'electronics-store',
            category: 'desktop',
            track: 'webapp',
            featuredWide: false,
            year: '2025',
            accent: '#4338ca',
            accentSoft: 'rgba(67, 56, 202, 0.34)',
            image: './assets/img/projects/electronics-store.jpg',
            webp: null,
            links: {
                primary: { url: 'https://github.com/ducklong0210/XDPTPM_QLCHBTBDT', type: 'source', labelKey: 'btnSource' }
            },
            tech: [
                { name: 'C#', icon: 'devicon-csharp-plain colored' },
                { name: '.NET WinForms', icon: 'devicon-windows8-plain colored' },
                { name: 'SQL Server', icon: 'devicon-microsoftsqlserver-plain colored' }
            ],
            copy: {
                default: {
                    shortTitle: 'QL Thiết Bị',
                    title: 'Quản Lý Cửa Hàng Thiết Bị Điện Tử',
                    desc: 'Phần mềm quản lý bán hàng thiết bị điện tử xây dựng trên C# .NET Framework WinForms (đồ án Xây dựng & Phát triển Phần mềm), hỗ trợ quản trị nhân viên, kho hàng, hóa đơn và thống kê.',
                    highlights: [
                        'Phân hệ chức năng đầy đủ: Đăng nhập, Admin, Nhân viên, Sản phẩm và Đơn hàng.',
                        'Theo dõi trạng thái đơn hàng theo thời gian thực và xem/in chi tiết hóa đơn (XemHoaDonForm).',
                        'Màn hình thống kê doanh thu hỗ trợ quản lý cửa hàng nắm bắt hiệu quả kinh doanh.'
                    ]
                },
                vn: {
                    shortTitle: 'QL Thiết Bị',
                    title: 'Quản Lý Cửa Hàng Thiết Bị Điện Tử',
                    desc: 'Phần mềm quản lý bán hàng thiết bị điện tử xây dựng trên C# .NET Framework WinForms (đồ án Xây dựng & Phát triển Phần mềm), hỗ trợ quản trị nhân viên, kho hàng, hóa đơn và thống kê.',
                    highlights: [
                        'Phân hệ nghiệp vụ đầy đủ: Đăng nhập, Quản trị, Nhân viên, Sản phẩm và Đơn hàng.',
                        'Quản lý trạng thái đơn hàng và tích hợp biểu mẫu xem hóa đơn chi tiết.',
                        'Hệ thống thống kê doanh số trực quan giúp theo dõi hoạt động bán hàng.'
                    ]
                },
                en: {
                    shortTitle: 'Electronics POS',
                    title: 'Electronics Store Management System',
                    desc: 'A C# .NET Framework Windows Forms management application for electronics retail stores, supporting staff administration, inventory control, order tracking, invoicing, and revenue analytics.',
                    highlights: [
                        'Complete operational views: Login, Admin, Staff (NhanVien), Products, and Orders.',
                        'Order status workflow paired with dedicated invoice preview forms (XemHoaDonForm).',
                        'Built-in revenue statistics view (ThongKe) backed by centralized DB connection.'
                    ]
                }
            }
        },
        {
            id: 'petcare-mobile',
            category: 'mobile',
            track: 'webapp',
            featuredWide: false,
            year: '2025',
            accent: '#0e7490',
            accentSoft: 'rgba(14, 116, 144, 0.34)',
            image: './assets/img/projects/petcare-mobile.jpg',
            webp: null,
            links: {
                primary: { url: 'https://github.com/ducklong0210/AppMobile', type: 'source', labelKey: 'btnSource' }
            },
            tech: [
                { name: 'Java', icon: 'devicon-java-plain colored' },
                { name: 'Android Studio', icon: 'devicon-androidstudio-plain colored' },
                { name: 'SQL / SQLite', icon: 'devicon-sqlite-plain colored' }
            ],
            copy: {
                default: {
                    shortTitle: 'Thú Cưng App',
                    title: 'Thú Cưng — Ứng Dụng Android (AppMobile)',
                    desc: 'Ứng dụng di động Android viết bằng Java trên Android Studio cho chủ đề chăm sóc & quản lý thú cưng, áp dụng kiến trúc Fragment & ViewModel kèm cơ sở dữ liệu SQL.',
                    highlights: [
                        'Tổ chức luồng xác thực LoginActivity kết hợp LoginRepository & LoginDataSource.',
                        'Điều hướng đa màn hình với HomeFragment, DashboardFragment và NotificationsFragment.',
                        'Thiết kế theo mô hình ViewModel tách biệt dữ liệu và giao diện Android.'
                    ]
                },
                vn: {
                    shortTitle: 'Thú Cưng App',
                    title: 'Thú Cưng — Ứng Dụng Android (AppMobile)',
                    desc: 'Ứng dụng di động Android viết bằng Java trên Android Studio cho chủ đề chăm sóc & quản lý thú cưng, áp dụng kiến trúc Fragment & ViewModel kèm cơ sở dữ liệu SQL.',
                    highlights: [
                        'Luồng đăng nhập hoàn chỉnh với LoginActivity, LoginRepository và LoginDataSource.',
                        'Thanh điều hướng mượt giữa 3 màn hình: Trang chủ, Bảng điều khiển và Thông báo.',
                        'Áp dụng mô hình Fragment + ViewModel kèm cấu trúc cơ sở dữ liệu thú cưng (SQL).'
                    ]
                },
                en: {
                    shortTitle: 'Pet Care App',
                    title: 'Pet Care — Android Mobile Application',
                    desc: 'A native Android mobile application developed in Java with Android Studio for pet care services, structured with Fragment & ViewModel architecture and SQL database schema.',
                    highlights: [
                        'Structured authentication flow using LoginActivity, LoginRepository, and LoginDataSource.',
                        'Bottom-navigation experience across Home, Dashboard, and Notifications fragments.',
                        'Clean separation of UI and state using Android ViewModel components and SQL storage.'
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
        transitionMode: 'auto', // auto | wipe | iris | flip | zoom | shutter
        autoCycleStep: 0,
        activeFilter: 'all', // all | game | web | app
        autoplay: !prefersReducedMotion,
        autoplayDuration: 6200,
        isStageHovered: false,
        isStageVisible: true,
        modalOpen: false,
        modalIndex: 0,
        lastFocusedEl: null
    };

    const effectOrder = ['wipe', 'iris', 'flip', 'zoom', 'shutter'];
    let autoplayRafId = null;
    let autoplayStartTs = 0;
    let autoplayPausedElapsed = 0;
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
        stageEffectTag: document.getElementById('stage-effect-tag'),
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
        modeButtons: document.querySelectorAll('#transition-mode-buttons .mode-btn'),

        filterTabsWrap: document.getElementById('project-filter-tabs'),
        filterTabs: document.querySelectorAll('#project-filter-tabs .filter-tab'),
        filterIndicator: document.getElementById('filter-active-indicator'),
        projectsGrid: document.getElementById('projects-grid'),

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

    function projectMatchesFilter(project, filterKey) {
        if (filterKey === 'all') return true;
        if (filterKey === 'app') return project.category === 'desktop' || project.category === 'mobile';
        return project.category === filterKey;
    }

    /* ==========================================================================
       4. RENDER STRUCTURED TWO-TRACK SHOWCASE (GAME vs WEB & APP) + FILMSTRIP
       ========================================================================== */
    function renderFilmstrip() {
        if (!els.stageFilmstrip) return;
        const copy = getCopy();
        const fragment = document.createDocumentFragment();
        projectsData.forEach((project, idx) => {
            const pCopy = getProjectCopy(project);
            const tag = (copy.shortTags && copy.shortTags[project.category]) || project.category.toUpperCase();
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'filmstrip-item' + (idx === state.activeIndex ? ' is-active' : '');
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-selected', idx === state.activeIndex ? 'true' : 'false');
            btn.dataset.index = String(idx);
            btn.innerHTML = `
                <div class="filmstrip-thumb">
                    <span class="filmstrip-domain-tag">${tag}</span>
                    <img src="${project.image}" alt="${pCopy.title}" loading="lazy" />
                </div>
                <span class="filmstrip-label">${pCopy.shortTitle}</span>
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
        const items = els.stageFilmstrip.querySelectorAll('.filmstrip-item');
        items.forEach((item, idx) => {
            const active = idx === state.activeIndex;
            item.classList.toggle('is-active', active);
            item.setAttribute('aria-selected', active ? 'true' : 'false');
            if (active && els.stageFilmstrip.scrollWidth > els.stageFilmstrip.clientWidth) {
                item.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', inline: 'nearest', block: 'nearest' });
            }
        });
    }

    function createCardElement(project, idx, copy) {
        const pCopy = getProjectCopy(project);
        const catLabel = copy.categories[project.category] || project.category;
        const matchesFilter = projectMatchesFilter(project, state.activeFilter);

        const card = document.createElement('article');
        card.className = 'project-card' +
            (project.featuredWide ? ' is-featured-wide' : '') +
            (idx === state.activeIndex ? ' is-stage-current' : '') +
            (matchesFilter ? '' : ' is-hidden');
        card.dataset.projectId = project.id;
        card.dataset.category = project.category;
        card.dataset.track = project.track;
        card.dataset.index = String(idx);
        card.setAttribute('tabindex', '0');

        const mediaMarkup = project.webp
            ? `<picture>
                   <source type="image/webp" srcset="${project.webp}" />
                   <img src="${project.image}" alt="${pCopy.title}" loading="lazy" />
               </picture>`
            : `<img src="${project.image}" alt="${pCopy.title}" loading="lazy" />`;

        const techIcons = project.tech
            .map((t) => `<i class="${t.icon}" title="${t.name}" aria-hidden="true"></i>`)
            .join('');

        const featuredList = project.featuredWide
            ? `<ul class="card-featured-highlights">
                   ${pCopy.highlights.map((h) => `<li><i class="fas fa-circle-check" aria-hidden="true"></i><span>${h}</span></li>`).join('')}
               </ul>`
            : '';

        const primaryIcon = project.links.primary.type === 'demo' ? 'fas fa-arrow-up-right-from-square' : 'fab fa-github';
        const extraAction = (project.featuredWide && project.links.extra)
            ? `<a class="project-link" target="_blank" rel="noopener noreferrer" href="${project.links.extra.url}">
                   <i class="${project.links.extra.icon}" aria-hidden="true"></i>
                   <span>${copy[project.links.extra.labelKey]}</span>
               </a>`
            : '';

        card.innerHTML = `
            <div class="card-media">
                ${mediaMarkup}
                <span class="card-badge">${catLabel}</span>
                <span class="card-year">${project.year}</span>
                <button type="button" class="card-stage-pin" title="${copy.btnSpotlight}" aria-label="${copy.btnSpotlight}: ${pCopy.title}">
                    <i class="fas fa-film" aria-hidden="true"></i>
                </button>
            </div>
            <div class="card-body">
                <h3>${pCopy.title}</h3>
                <div class="project-tech" aria-label="${project.tech.map((t) => t.name).join(', ')}">
                    ${techIcons}
                </div>
                <p class="project-desc">${pCopy.desc}</p>
                ${featuredList}
                <div class="card-actions">
                    <button type="button" class="card-detail-btn" data-open-modal="${idx}">
                        <i class="fas fa-expand" aria-hidden="true"></i>
                        <span>${copy.btnDetails}</span>
                    </button>
                    <a class="project-link" target="_blank" rel="noopener noreferrer" href="${project.links.primary.url}">
                        <i class="${primaryIcon}" aria-hidden="true"></i>
                        <span>${copy[project.links.primary.labelKey]}</span>
                    </a>
                    ${extraAction}
                </div>
            </div>
        `;

        const pinBtn = card.querySelector('.card-stage-pin');
        pinBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const dir = idx >= state.activeIndex ? 'next' : 'prev';
            goToScene(idx, dir);
            els.stage.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
        });

        const detailBtn = card.querySelector('.card-detail-btn');
        detailBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(idx, detailBtn);
        });

        card.querySelectorAll('.project-link').forEach((extLink) => {
            extLink.addEventListener('click', (e) => e.stopPropagation());
        });

        card.addEventListener('click', () => openModal(idx, card));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(idx, card);
            }
        });

        if (isFinePointer && !prefersReducedMotion) {
            const maxDeg = project.featuredWide ? 3.5 : 7;
            card.addEventListener('pointermove', (e) => {
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                const rotY = (px - 0.5) * maxDeg;
                const rotX = (0.5 - py) * (maxDeg * 0.85);
                card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
                card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
                card.style.transform = `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-6px)`;
            });
            card.addEventListener('pointerleave', () => {
                card.style.transform = '';
            });
        }

        return card;
    }

    function buildTrackSection({ trackId, iconClass, title, desc, countText, items, copy }) {
        const hasVisible = items.some(({ project }) => projectMatchesFilter(project, state.activeFilter));
        const section = document.createElement('div');
        section.className = 'project-track-section' + (hasVisible ? '' : ' is-track-hidden');
        section.dataset.trackSection = trackId;

        section.innerHTML = `
            <div class="track-header">
                <div class="track-title-group">
                    <h3 class="track-heading"><i class="${iconClass}" aria-hidden="true"></i><span>${title}</span></h3>
                    <p class="track-desc">${desc}</p>
                </div>
                <span class="track-count-pill">${countText}</span>
            </div>
            <div class="projects-grid projects-showcase-grid"></div>
        `;

        const grid = section.querySelector('.projects-showcase-grid');
        items.forEach(({ project, idx }) => {
            grid.appendChild(createCardElement(project, idx, copy));
        });

        return section;
    }

    function renderProjectCards() {
        if (!els.projectsGrid) return;
        const copy = getCopy();
        const gameItems = [];
        const webAppItems = [];

        projectsData.forEach((project, idx) => {
            if (project.track === 'game') gameItems.push({ project, idx });
            else webAppItems.push({ project, idx });
        });

        const fragment = document.createDocumentFragment();

        // Track 1: Web Full-Stack & Application Software — Flagship Web wide card + 3 App columns
        fragment.appendChild(buildTrackSection({
            trackId: 'webapp',
            iconClass: 'fas fa-layer-group',
            title: copy.trackWebAppTitle,
            desc: copy.trackWebAppDesc,
            countText: copy.trackWebAppCount,
            items: webAppItems,
            copy
        }));

        // Track 2: Game Development (Unity & C#) — 3 balanced columns
        fragment.appendChild(buildTrackSection({
            trackId: 'game',
            iconClass: 'fas fa-gamepad',
            title: copy.trackGameTitle,
            desc: copy.trackGameDesc,
            countText: copy.trackGameCount,
            items: gameItems,
            copy
        }));

        els.projectsGrid.innerHTML = '';
        els.projectsGrid.appendChild(fragment);
        updateFilterCounts();
        if (typeof snapshotReflowRects === 'function') {
            requestAnimationFrame(snapshotReflowRects);
        }
    }

    function updateFilterCounts() {
        const counts = { all: projectsData.length, game: 0, web: 0, app: 0 };
        projectsData.forEach((p) => {
            if (p.category === 'game') counts.game += 1;
            else if (p.category === 'web') counts.web += 1;
            else if (p.category === 'desktop' || p.category === 'mobile') counts.app += 1;
        });
        document.querySelectorAll('.filter-count[data-count]').forEach((badge) => {
            const key = badge.dataset.count;
            if (counts[key] !== undefined) badge.textContent = String(counts[key]);
        });
    }

    function syncActiveCardHighlight() {
        const cards = els.projectsGrid.querySelectorAll('.project-card');
        cards.forEach((card) => {
            card.classList.toggle('is-stage-current', Number(card.dataset.index) === state.activeIndex);
        });
    }

    /* ==========================================================================
       5. CINEMATIC SPOTLIGHT STAGE SCENE TRANSITIONS
       ========================================================================== */
    function resolveEffectKey() {
        if (state.transitionMode !== 'auto') return state.transitionMode;
        const chosen = effectOrder[state.autoCycleStep % effectOrder.length];
        state.autoCycleStep += 1;
        return chosen;
    }

    function renderStageContent(index, animateDirection = null, chosenEffect = null) {
        const project = projectsData[index];
        const copy = getCopy();
        const pCopy = getProjectCopy(project);

        els.stage.style.setProperty('--pm-scene-accent', project.accent);
        els.stage.style.setProperty('--pm-scene-accent-soft', project.accentSoft);

        els.stageCounter.textContent = `${index + 1} / ${projectsData.length}`;
        els.stageCategory.textContent = copy.categories[project.category] || project.category;
        els.stageYear.textContent = project.year;

        const effectKey = chosenEffect || (state.transitionMode === 'auto' ? effectOrder[0] : state.transitionMode);
        els.stageEffectTag.textContent = copy.effectNames[effectKey] || effectKey;

        els.stageCurrImg.src = project.image;
        els.stageCurrImg.alt = pCopy.title;

        els.stageTitle.textContent = pCopy.title;
        els.stageDesc.textContent = pCopy.desc;
        els.stageHighlights.innerHTML = pCopy.highlights
            .map((item) => `<li><i class="fas fa-circle-check" aria-hidden="true"></i><span>${item}</span></li>`)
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
        syncActiveCardHighlight();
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
        const effectKey = resolveEffectKey();

        state.activeIndex = normalized;
        resetAutoplayClock();

        if (prefersReducedMotion) {
            renderStageContent(normalized, null, effectKey);
            return;
        }

        const prevImgEl = els.stageLayerPrev.querySelector('img');
        if (prevImgEl) prevImgEl.src = prevProject.image;

        clearStageAnimationClasses();
        if (stageAnimTimer) clearTimeout(stageAnimTimer);

        renderStageContent(normalized, direction, effectKey);

        void els.stageViewport.offsetWidth;
        isAnimatingStage = true;
        els.stageViewport.classList.add('is-animating', `anim-${effectKey}-${direction}`);

        stageAnimTimer = setTimeout(() => {
            clearStageAnimationClasses();
            isAnimatingStage = false;
        }, 700);
    }

    /* ==========================================================================
       6. AUTOPLAY PROGRESS LOOP
       ========================================================================== */
    function updateAutoplayButtonUI() {
        if (!els.stageAutoplayBtn) return;
        els.stageAutoplayBtn.setAttribute('aria-pressed', state.autoplay ? 'true' : 'false');
        els.stageAutoplayBtn.setAttribute('aria-label', state.autoplay ? 'Pause auto scene transition' : 'Resume auto scene transition');
        els.stageAutoplayBtn.innerHTML = state.autoplay
            ? '<i class="fas fa-pause" aria-hidden="true"></i>'
            : '<i class="fas fa-play" aria-hidden="true"></i>';
    }

    function resetAutoplayClock() {
        autoplayStartTs = performance.now();
        autoplayPausedElapsed = 0;
        if (els.stageProgressFill) {
            els.stageProgressFill.style.transform = 'scaleX(0)';
        }
    }

    function tickAutoplay(now) {
        const shouldRun = state.autoplay && !state.isStageHovered && state.isStageVisible && !state.modalOpen && !document.hidden && !prefersReducedMotion;
        if (shouldRun) {
            if (!autoplayStartTs) autoplayStartTs = now - autoplayPausedElapsed;
            const elapsed = now - autoplayStartTs;
            const progress = Math.min(elapsed / state.autoplayDuration, 1);
            if (els.stageProgressFill) {
                els.stageProgressFill.style.transform = `scaleX(${progress.toFixed(4)})`;
            }
            if (progress >= 1) {
                goToScene(state.activeIndex + 1, 'next');
            }
        } else if (autoplayStartTs) {
            autoplayPausedElapsed = Math.min(now - autoplayStartTs, state.autoplayDuration);
            autoplayStartTs = 0;
        }
        autoplayRafId = requestAnimationFrame(tickAutoplay);
    }

    /* ==========================================================================
       7. FLIP CATEGORY FILTERING & TRACK VISIBILITY
       ========================================================================== */
    function positionFilterIndicator(activeTab) {
        if (!els.filterIndicator || !els.filterTabsWrap || !activeTab) return;
        const wrapRect = els.filterTabsWrap.getBoundingClientRect();
        const tabRect = activeTab.getBoundingClientRect();
        if (tabRect.width === 0) return;
        const offsetX = tabRect.left - wrapRect.left;
        els.filterIndicator.style.width = `${tabRect.width}px`;
        els.filterIndicator.style.transform = `translate3d(${offsetX}px, 0, 0)`;
    }

    function syncTrackHeadersVisibility() {
        const trackSections = els.projectsGrid.querySelectorAll('.project-track-section');
        trackSections.forEach((sec) => {
            const visibleCards = sec.querySelectorAll('.project-card:not(.is-hidden)');
            sec.classList.toggle('is-track-hidden', visibleCards.length === 0);
        });
    }

    function applyCategoryFilter(filterKey) {
        if (state.activeFilter === filterKey) return;
        state.activeFilter = filterKey;

        const cards = Array.from(els.projectsGrid.querySelectorAll('.project-card'));

        els.filterTabs.forEach((tab) => {
            const active = tab.dataset.filter === filterKey;
            tab.classList.toggle('is-active', active);
            tab.setAttribute('aria-selected', active ? 'true' : 'false');
            if (active) positionFilterIndicator(tab);
        });

        // Also smoothly transition the Spotlight Stage to a matching project if needed
        const currentProj = projectsData[state.activeIndex];
        if (!projectMatchesFilter(currentProj, filterKey)) {
            const firstMatchIdx = projectsData.findIndex((p) => projectMatchesFilter(p, filterKey));
            if (firstMatchIdx !== -1) {
                goToScene(firstMatchIdx, firstMatchIdx > state.activeIndex ? 'next' : 'prev');
            }
        }

        if (prefersReducedMotion) {
            cards.forEach((card) => {
                const proj = projectsData[Number(card.dataset.index)];
                const match = projectMatchesFilter(proj, filterKey);
                card.classList.toggle('is-hidden', !match);
                card.classList.remove('is-filtering-out', 'is-entering');
            });
            syncTrackHeadersVisibility();
            return;
        }

        const firstRects = new Map();
        const outgoing = [];
        const surviving = [];
        const incoming = [];

        cards.forEach((card) => {
            const proj = projectsData[Number(card.dataset.index)];
            const isCurrentlyVisible = !card.classList.contains('is-hidden');
            const willBeVisible = projectMatchesFilter(proj, filterKey);
            if (isCurrentlyVisible) {
                firstRects.set(card, card.getBoundingClientRect());
            }
            if (isCurrentlyVisible && !willBeVisible) outgoing.push(card);
            else if (isCurrentlyVisible && willBeVisible) surviving.push(card);
            else if (!isCurrentlyVisible && willBeVisible) incoming.push(card);
        });

        outgoing.forEach((card) => card.classList.add('is-filtering-out'));

        const finishSwap = () => {
            outgoing.forEach((card) => {
                card.classList.add('is-hidden');
                card.classList.remove('is-filtering-out');
            });

            // Unhide incoming track sections before measuring LAST positions
            els.projectsGrid.querySelectorAll('.project-track-section').forEach((sec) => {
                sec.classList.remove('is-track-hidden');
            });

            incoming.forEach((card, i) => {
                card.classList.remove('is-hidden', 'is-filtering-out', 'is-entering');
                card.style.setProperty('--enter-delay', `${Math.min(i * 55, 240)}ms`);
                void card.offsetWidth;
                card.classList.add('is-entering');
            });

            syncTrackHeadersVisibility();

            surviving.forEach((card) => {
                const prev = firstRects.get(card);
                if (!prev) return;
                const next = card.getBoundingClientRect();
                const dx = prev.left - next.left;
                const dy = prev.top - next.top;
                if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;

                card.style.transition = 'none';
                card.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
                requestAnimationFrame(() => {
                    card.style.transition = 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)';
                    card.style.transform = 'translate3d(0, 0, 0)';
                    const cleanup = () => {
                        card.style.transition = '';
                        card.style.transform = '';
                        card.removeEventListener('transitionend', cleanup);
                    };
                    card.addEventListener('transitionend', cleanup);
                });
            });
        };

        if (outgoing.length > 0) {
            setTimeout(finishSwap, 200);
        } else {
            finishSwap();
        }
    }

    /* ==========================================================================
       8. PROJECT SCENE INSPECTOR MODAL
       ========================================================================== */
    function populateModal(index, direction = null) {
        const project = projectsData[index];
        const copy = getCopy();
        const pCopy = getProjectCopy(project);

        els.modalImg.src = project.image;
        els.modalImg.alt = pCopy.title;
        els.modalCounter.textContent = `${index + 1} / ${projectsData.length}`;
        els.modalCat.textContent = copy.categories[project.category] || project.category;
        els.modalYear.textContent = project.year;
        els.modalTitle.textContent = pCopy.title;
        els.modalDesc.textContent = pCopy.desc;

        els.modalHighlights.innerHTML = pCopy.highlights
            .map((h) => `<li><i class="fas fa-check-circle" aria-hidden="true"></i><span>${h}</span></li>`)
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
       9. LANGUAGE SWITCHER WITH SMOOTH CROSSFADE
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
            renderProjectCards();
            if (state.modalOpen) populateModal(state.modalIndex);

            const activeTab = els.filterTabsWrap.querySelector('.filter-tab.is-active');
            requestAnimationFrame(() => positionFilterIndicator(activeTab));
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
       10. SECTION SCENE CURTAIN, SCROLL PROGRESS & INTERSECTION OBSERVERS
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
       11. EVENT WIRING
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

    els.stage.addEventListener('mouseenter', () => { state.isStageHovered = true; });
    els.stage.addEventListener('mouseleave', () => { state.isStageHovered = false; });
    els.stage.addEventListener('focusin', () => { state.isStageHovered = true; });
    els.stage.addEventListener('focusout', () => { state.isStageHovered = false; });

    els.stageAutoplayBtn.addEventListener('click', () => {
        state.autoplay = !state.autoplay;
        updateAutoplayButtonUI();
        if (state.autoplay) resetAutoplayClock();
    });

    els.modeButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const mode = btn.dataset.mode;
            state.transitionMode = mode;
            els.modeButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
            goToScene(state.activeIndex + 1, 'next');
        });
    });

    els.filterTabs.forEach((tab) => {
        tab.addEventListener('click', () => applyCategoryFilter(tab.dataset.filter));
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
       11B. SMOOTH FLIP REFLOW ON WINDOW RESIZE (Co vào dãn ra mượt mà)
       ========================================================================== */
    const trackedReflowSelector = '.skill-group, .filmstrip-item, .project-card:not(.is-hidden)';
    let prevReflowRects = new Map();
    let resizeReflowRaf = null;

    function snapshotReflowRects() {
        prevReflowRects.clear();
        document.querySelectorAll(trackedReflowSelector).forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
                prevReflowRects.set(el, { left: rect.left, top: rect.top });
            }
        });
    }

    function runSmoothResizeReflow() {
        const activeTab = els.filterTabsWrap.querySelector('.filter-tab.is-active');
        positionFilterIndicator(activeTab);

        if (prefersReducedMotion || prevReflowRects.size === 0) {
            snapshotReflowRects();
            return;
        }

        const moved = [];
        document.querySelectorAll(trackedReflowSelector).forEach((el) => {
            const oldPos = prevReflowRects.get(el);
            if (!oldPos) return;
            const rect = el.getBoundingClientRect();
            const dx = oldPos.left - rect.left;
            const dy = oldPos.top - rect.top;
            // Chỉ trượt FLIP mượt khi phần tử thực sự đổi hàng / nhảy cột
            if (Math.abs(dy) > 22 || Math.abs(dx) > 48) {
                moved.push({ el, dx, dy });
            }
        });

        moved.forEach(({ el, dx, dy }) => {
            el.style.transition = 'none';
            el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });

        if (moved.length > 0) {
            void document.body.offsetWidth;
            requestAnimationFrame(() => {
                moved.forEach(({ el }) => {
                    el.style.transition = 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1)';
                    el.style.transform = 'translate3d(0, 0, 0)';
                    const done = () => {
                        el.style.transition = '';
                        el.style.transform = '';
                        el.removeEventListener('transitionend', done);
                    };
                    el.addEventListener('transitionend', done);
                });
            });
        }

        snapshotReflowRects();
    }

    window.addEventListener('resize', () => {
        if (resizeReflowRaf) cancelAnimationFrame(resizeReflowRaf);
        resizeReflowRaf = requestAnimationFrame(() => {
            runSmoothResizeReflow();
            resizeReflowRaf = null;
        });
    });

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            const activeTab = els.filterTabsWrap.querySelector('.filter-tab.is-active');
            positionFilterIndicator(activeTab);
            snapshotReflowRects();
        });
    }

    /* ==========================================================================
       12. BOOTSTRAP
       ========================================================================== */
    updateLanguage('default', false);
    updateAutoplayButtonUI();
    updateScrollTelemetry();
    setupObservers();
    resetAutoplayClock();
    requestAnimationFrame(snapshotReflowRects);
    autoplayRafId = requestAnimationFrame(tickAutoplay);
});
