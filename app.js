document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
        document.body.classList.add("has-motion");
    }

    // ------------------------------------------------------------------
    // 1. Theme Persistence & Toggle
    // ------------------------------------------------------------------
    const themeToggle = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
        root.setAttribute("data-theme", savedTheme);
    }

    themeToggle?.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("portfolio-theme", next);
    });

    // ------------------------------------------------------------------
    // 2. Navigation, Scroll Progress & Scroll Spy
    // ------------------------------------------------------------------
    const nav = document.querySelector(".site-nav");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = [...document.querySelectorAll(".site-nav a")];
    const sections = [...document.querySelectorAll("main section[id]")];
    const progressBar = document.getElementById("scroll-progress");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const updateProgress = () => {
        if (!progressBar) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
        progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    };

    const setActiveLink = () => {
        if (!sections.length) return;
        const offset = window.scrollY + window.innerHeight * 0.3;
        let currentId = sections[0].id;

        sections.forEach((section) => {
            if (offset >= section.offsetTop) {
                currentId = section.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
        });
    };

    updateProgress();
    setActiveLink();
    window.addEventListener("scroll", () => {
        updateProgress();
        setActiveLink();
    }, { passive: true });
    window.addEventListener("resize", updateProgress);

    // ------------------------------------------------------------------
    // 3. Reveal on Scroll
    // ------------------------------------------------------------------
    const revealEls = [...document.querySelectorAll(".reveal")];
    if (!reduceMotion && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.02, rootMargin: "0px 0px 80px 0px" }
        );

        revealEls.forEach((el, index) => {
            el.style.transitionDelay = `${Math.min((index % 4) * 25, 100)}ms`;
            revealObserver.observe(el);
        });
    } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // ------------------------------------------------------------------
    // 4. Focus Rotator (Matches AI Full Stack, Cloud AWS, Analyst)
    // ------------------------------------------------------------------
    const focusRotator = document.getElementById("focus-rotator");
    if (focusRotator && !reduceMotion) {
        const focusItems = [
            "AI & Full Stack Engineering",
            "Cloud Architecture (AWS & Snowflake)",
            "FastAPI & PostgreSQL Systems",
            "Data Analytics & Power BI",
            "AI-Assisted Agile Delivery"
        ];
        let focusIdx = 0;

        setInterval(() => {
            focusRotator.classList.add("is-swapping");
            setTimeout(() => {
                focusIdx = (focusIdx + 1) % focusItems.length;
                focusRotator.textContent = focusItems[focusIdx];
                focusRotator.classList.remove("is-swapping");
            }, 180);
        }, 2400);
    }

    // ------------------------------------------------------------------
    // 5. Collapsible Credentials Vault & Category Filter Pills
    // ------------------------------------------------------------------
    const toggleCertsBtn = document.getElementById("toggle-certs-btn");
    const certVaultDrawer = document.getElementById("cert-vault-drawer");
    const filterPills = [...document.querySelectorAll(".filter-pill")];
    const certCards = [...document.querySelectorAll(".cert-card")];

    if (toggleCertsBtn && certVaultDrawer) {
        toggleCertsBtn.addEventListener("click", () => {
            const isCollapsed = certVaultDrawer.classList.toggle("is-collapsed");
            const isExpanded = !isCollapsed;

            certVaultDrawer.hidden = isCollapsed;
            toggleCertsBtn.setAttribute("aria-expanded", String(isExpanded));
            toggleCertsBtn.textContent = isExpanded
                ? "Hide Certificates ▴"
                : "View All Certificates (14) ▾";

            if (isExpanded) {
                certVaultDrawer.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
            }
        });
    }

    filterPills.forEach((pill) => {
        pill.addEventListener("click", () => {
            const filter = pill.getAttribute("data-filter") || "all";

            filterPills.forEach((p) => {
                const isActive = p === pill;
                p.classList.toggle("is-active", isActive);
                p.setAttribute("aria-selected", String(isActive));
            });

            certCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                const visible = filter === "all" || category === filter;
                card.classList.toggle("is-hidden", !visible);
            });
        });
    });

    // ------------------------------------------------------------------
    // 6. Modal Helpers & Certificate Lightbox (Image + PDF)
    // ------------------------------------------------------------------
    const certModal = document.getElementById("cert-modal");
    const certModalTitle = document.getElementById("cert-modal-title");
    const certModalIssuer = document.getElementById("cert-modal-issuer");
    const certModalImage = document.getElementById("cert-modal-image");
    const certModalPdf = document.getElementById("cert-modal-pdf");
    const certOriginalLink = document.getElementById("cert-original-link");
    const certVerifyLink = document.getElementById("cert-verify-link");
    const certCloseBtn = document.getElementById("cert-close-btn");

    const projectModal = document.getElementById("project-modal");
    const projectModalType = document.getElementById("project-modal-type");
    const projectModalTitle = document.getElementById("project-modal-title");
    const projectModalBody = document.getElementById("project-modal-body");
    const projectCloseBtn = document.getElementById("project-close-btn");

    const docModal = document.getElementById("doc-modal");
    const docModalRole = document.getElementById("doc-modal-role");
    const docModalTitle = document.getElementById("doc-modal-title");
    const docModalPdf = document.getElementById("doc-modal-pdf");
    const docOpenTab = document.getElementById("doc-open-tab");
    const docDownloadBtn = document.getElementById("doc-download-btn");
    const docCloseBtn = document.getElementById("doc-close-btn");
    const docSwitchPills = [...document.querySelectorAll(".doc-switch-pill")];

    const syncModalBodyLock = () => {
        const anyOpen =
            certModal?.classList.contains("is-open") ||
            projectModal?.classList.contains("is-open") ||
            docModal?.classList.contains("is-open");
        document.body.classList.toggle("modal-open", Boolean(anyOpen));
    };

    const closeCertModal = () => {
        if (!certModal) return;
        certModal.classList.remove("is-open");
        certModal.setAttribute("aria-hidden", "true");
        if (certModalImage) {
            certModalImage.src = "";
            certModalImage.alt = "";
            certModalImage.style.display = "none";
        }
        if (certModalPdf) {
            certModalPdf.src = "";
            certModalPdf.style.display = "none";
        }
        syncModalBodyLock();
    };

    const openCertModal = (src, title, issuer, verifyUrl) => {
        if (!certModal || !certModalTitle || !certOriginalLink) return;

        certModalTitle.textContent = title;
        if (certModalIssuer) {
            certModalIssuer.textContent = issuer || "Verified Credential";
        }
        certOriginalLink.href = src;

        if (certVerifyLink) {
            if (verifyUrl) {
                certVerifyLink.href = verifyUrl;
                certVerifyLink.hidden = false;
            } else {
                certVerifyLink.href = "#";
                certVerifyLink.hidden = true;
            }
        }

        const isPdf = src.toLowerCase().endsWith(".pdf");
        if (isPdf && certModalPdf) {
            if (certModalImage) certModalImage.style.display = "none";
            certModalPdf.src = `${src}#view=FitH`;
            certModalPdf.style.display = "block";
        } else if (certModalImage) {
            if (certModalPdf) certModalPdf.style.display = "none";
            certModalImage.src = src;
            certModalImage.alt = title;
            certModalImage.style.display = "block";
        }

        certModal.classList.add("is-open");
        certModal.setAttribute("aria-hidden", "false");
        syncModalBodyLock();
    };

    document.querySelectorAll(".cert-trigger").forEach((card) => {
        card.addEventListener("click", () => {
            const src = card.getAttribute("data-cert-src");
            const title = card.getAttribute("data-cert-title") || "Certificate";
            const issuer = card.getAttribute("data-cert-issuer") || "Verified Credential";
            const verifyUrl = card.getAttribute("data-cert-verify") || "";
            if (src) {
                openCertModal(src, title, issuer, verifyUrl);
            }
        });
    });

    certCloseBtn?.addEventListener("click", closeCertModal);
    certModal?.addEventListener("click", (e) => {
        if (e.target === certModal) closeCertModal();
    });

    // ------------------------------------------------------------------
    // 7. Project Case Brief Modal
    // ------------------------------------------------------------------
    const projectBriefs = {
        "crop-watch": {
            type: "PRJ-01 // AI & Computer Vision · IoT",
            title: "Crop Watch — AI Crop Disease Detection",
            blocks: [
                {
                    heading: "Objective",
                    text: "Support early agricultural intervention by identifying paddy crop disease risks from leaf imagery and IoT monitoring streams."
                },
                {
                    heading: "Workflow & Architecture",
                    items: [
                        "Data Preprocessing (Python): Prepared and normalized image inputs alongside structured IoT sensor monitoring signals.",
                        "Classification Model (CNN): Built a convolutional neural network pipeline to classify paddy disease indicators.",
                        "Decision Support: Flagged early disease risk conditions to enable timely preventive crop care."
                    ]
                },
                {
                    heading: "Core Stack & Repository",
                    text: "Python, Convolutional Neural Networks (CNN), IoT Telemetry, Data Preprocessing · GitHub: github.com/Eyaagul"
                }
            ]
        },
        "customer-behavior": {
            type: "PRJ-02 // Analytics & Business Intelligence",
            title: "Customer Behavior Analysis",
            blocks: [
                {
                    heading: "Objective",
                    text: "Clean raw customer transaction and demographic records, uncover recurring behavioral segments, and deliver decision-ready KPI reporting."
                },
                {
                    heading: "Workflow & Architecture",
                    items: [
                        "Data Preparation (Python & Excel): Handled missing values, standardized formats, and deduplicated customer records.",
                        "Relational Analysis (PostgreSQL): Executed aggregation, grouping, and cohort-style SQL queries to surface behavioral patterns.",
                        "Visualization (Power BI): Built interactive executive dashboards tracking key customer KPIs and trend shifts."
                    ]
                },
                {
                    heading: "Core Stack & Repository",
                    text: "Python (Pandas), PostgreSQL, SQL, Power BI, Microsoft Excel · GitHub: github.com/Eyaagul"
                }
            ]
        },
        "smart-inventory": {
            type: "PRJ-03 // Cloud & DevOps Project",
            title: "Smart Inventory & Order Management System",
            blocks: [
                {
                    heading: "Application & Containerization",
                    items: [
                        "Developed a two-tier web application with a React frontend, Flask backend, and MySQL database.",
                        "Containerized the frontend and backend using Docker and managed multi-container services using Docker Compose.",
                        "Configured container health checks, restart policies, and persistent MySQL storage using Docker Compose."
                    ]
                },
                {
                    heading: "CI/CD Pipeline & AWS Deployment",
                    items: [
                        "Created Docker images and published them to Docker Hub for image distribution.",
                        "Implemented a Jenkins CI/CD pipeline to automatically build and push updated Docker images when changes were pushed to GitHub.",
                        "Deployed the application on an AWS EC2 Ubuntu instance and configured Jenkins to connect to EC2 through SSH for automated deployment."
                    ]
                },
                {
                    heading: "Core Stack & Repository",
                    text: "React, Flask, MySQL, Docker, Docker Compose, Docker Hub, Jenkins CI/CD, AWS EC2 (Ubuntu), SSH · GitHub: github.com/Eyaagul/smart-inventory-order-system"
                }
            ]
        }
    };

    const closeProjectModal = () => {
        if (!projectModal) return;
        projectModal.classList.remove("is-open");
        projectModal.setAttribute("aria-hidden", "true");
        syncModalBodyLock();
    };

    const openProjectModal = (key) => {
        const data = projectBriefs[key];
        if (!data || !projectModal || !projectModalTitle || !projectModalBody) return;

        if (projectModalType) projectModalType.textContent = data.type;
        projectModalTitle.textContent = data.title;
        projectModalBody.innerHTML = "";

        data.blocks.forEach((block) => {
            const section = document.createElement("div");
            section.className = "brief-block";

            const heading = document.createElement("h4");
            heading.textContent = block.heading;
            section.appendChild(heading);

            if (block.text) {
                const p = document.createElement("p");
                p.textContent = block.text;
                section.appendChild(p);
            }

            if (block.items) {
                const ul = document.createElement("ul");
                block.items.forEach((itemText) => {
                    const li = document.createElement("li");
                    li.textContent = itemText;
                    ul.appendChild(li);
                });
                section.appendChild(ul);
            }

            projectModalBody.appendChild(section);
        });

        projectModal.classList.add("is-open");
        projectModal.setAttribute("aria-hidden", "false");
        syncModalBodyLock();
    };

    document.querySelectorAll(".project-detail-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const key = btn.getAttribute("data-project");
            if (key) openProjectModal(key);
        });
    });

    projectCloseBtn?.addEventListener("click", closeProjectModal);
    projectModal?.addEventListener("click", (e) => {
        if (e.target === projectModal) closeProjectModal();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeAllPickers();
            if (certModal?.classList.contains("is-open")) closeCertModal();
            if (projectModal?.classList.contains("is-open")) closeProjectModal();
            if (docModal?.classList.contains("is-open")) closeDocModal();
        }
    });

    // ------------------------------------------------------------------
    // 8. Role-Based Resume & Cover Letter Pickers + Viewer Modal
    // ------------------------------------------------------------------
    const docCatalog = {
        resume: {
            label: "Resume",
            downloadLabel: "Download Resume ↓",
            roles: {
                "ai-fullstack": {
                    title: "AI Full Stack Developer",
                    src: "assets/docs/resume-ai-fullstack.pdf",
                    downloadName: "Eyaagul_NM_Resume_AI_FullStack.pdf"
                },
                "cloud-aws": {
                    title: "Cloud Engineer (AWS)",
                    src: "assets/docs/resume-cloud-aws.pdf",
                    downloadName: "Eyaagul_NM_Resume_Cloud_AWS.pdf"
                },
                "data-analyst": {
                    title: "Data Analyst",
                    src: "assets/docs/resume-data-analyst.pdf",
                    downloadName: "Eyaagul_NM_Resume_Data_Analyst.pdf"
                }
            }
        },
        "cover-letter": {
            label: "Cover Letter",
            downloadLabel: "Download Cover Letter ↓",
            roles: {
                "ai-fullstack": {
                    title: "AI Full Stack Developer",
                    src: "assets/docs/cover-letter-ai-fullstack.pdf",
                    downloadName: "Eyaagul_NM_CoverLetter_AI_FullStack.pdf"
                },
                "cloud-aws": {
                    title: "Cloud Engineer (AWS)",
                    src: "assets/docs/cover-letter-cloud-aws.pdf",
                    downloadName: "Eyaagul_NM_CoverLetter_Cloud_AWS.pdf"
                },
                "data-analyst": {
                    title: "Data Analyst",
                    src: "assets/docs/cover-letter-data-analyst.pdf",
                    downloadName: "Eyaagul_NM_CoverLetter_Data_Analyst.pdf"
                }
            }
        }
    };

    let activeDocType = "resume";
    const docPickers = [...document.querySelectorAll(".doc-picker")];

    const closeAllPickers = (exceptPicker = null) => {
        docPickers.forEach((picker) => {
            if (picker === exceptPicker) return;
            picker.classList.remove("is-open");
            const trigger = picker.querySelector(".doc-picker-trigger");
            const menu = picker.querySelector(".role-dropdown");
            trigger?.setAttribute("aria-expanded", "false");
            if (menu) menu.hidden = true;
        });
    };

    docPickers.forEach((picker) => {
        const trigger = picker.querySelector(".doc-picker-trigger");
        const menu = picker.querySelector(".role-dropdown");
        if (!trigger || !menu) return;

        trigger.addEventListener("click", (event) => {
            event.stopPropagation();
            const willOpen = menu.hidden;
            closeAllPickers(picker);
            picker.classList.toggle("is-open", willOpen);
            menu.hidden = !willOpen;
            trigger.setAttribute("aria-expanded", String(willOpen));
        });
    });

    document.addEventListener("click", (event) => {
        if (!event.target.closest(".doc-picker")) {
            closeAllPickers();
        }
    });

    const closeDocModal = () => {
        if (!docModal) return;
        docModal.classList.remove("is-open");
        docModal.setAttribute("aria-hidden", "true");
        if (docModalPdf) docModalPdf.src = "";
        syncModalBodyLock();
    };

    const renderDocInModal = (docType, roleKey) => {
        const docGroup = docCatalog[docType];
        const entry = docGroup?.roles?.[roleKey];
        if (!docGroup || !entry || !docModal) return;

        activeDocType = docType;
        if (docModalTitle) docModalTitle.textContent = docGroup.label;
        if (docModalRole) docModalRole.textContent = `Hiring Track · ${entry.title}`;
        if (docModalPdf) docModalPdf.src = `${entry.src}#view=FitH`;
        if (docOpenTab) docOpenTab.href = entry.src;
        if (docDownloadBtn) {
            docDownloadBtn.href = entry.src;
            docDownloadBtn.setAttribute("download", entry.downloadName);
            docDownloadBtn.textContent = docGroup.downloadLabel;
        }

        docSwitchPills.forEach((pill) => {
            const isActive = pill.getAttribute("data-switch-role") === roleKey;
            pill.classList.toggle("is-active", isActive);
            pill.setAttribute("aria-selected", String(isActive));
        });
    };

    const openDocModal = (docType, roleKey) => {
        renderDocInModal(docType, roleKey);
        if (!docModal) return;
        docModal.classList.add("is-open");
        docModal.setAttribute("aria-hidden", "false");
        syncModalBodyLock();
    };

    document.querySelectorAll(".role-option").forEach((option) => {
        option.addEventListener("click", () => {
            const docType = option.getAttribute("data-doc-type") || "resume";
            const roleKey = option.getAttribute("data-role") || "ai-fullstack";
            closeAllPickers();
            openDocModal(docType, roleKey);
        });
    });

    docSwitchPills.forEach((pill) => {
        pill.addEventListener("click", () => {
            const roleKey = pill.getAttribute("data-switch-role");
            if (roleKey) renderDocInModal(activeDocType, roleKey);
        });
    });

    docCloseBtn?.addEventListener("click", closeDocModal);
    docModal?.addEventListener("click", (event) => {
        if (event.target === docModal) closeDocModal();
    });

    // ------------------------------------------------------------------
    // 8. Copy to Clipboard with Toast Feedback
    // ------------------------------------------------------------------
    const toast = document.getElementById("copy-toast");
    let toastTimer;

    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove("is-visible");
        }, 2200);
    };

    document.querySelectorAll(".copy-trigger").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const value = btn.getAttribute("data-copy");
            if (!value) return;

            try {
                await navigator.clipboard.writeText(value);
                showToast(`Copied: ${value}`);
            } catch {
                showToast(value);
            }
        });
    });
});
