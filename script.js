/* =========================================================
   PP PORTFOLIO
   MAIN JAVASCRIPT
========================================================= */


/* =========================================================
   AI RESUME ANALYZER
========================================================= */

const resumeDropzone = document.getElementById("resumeDropzone");
const resumeFile = document.getElementById("resumeFile");
const selectedFile = document.getElementById("selectedFile");
const analyzeResume = document.getElementById("analyzeResume");


if (resumeDropzone && resumeFile) {

    resumeDropzone.addEventListener("click", function () {
        resumeFile.click();
    });

    resumeFile.addEventListener("change", function () {
        const file = resumeFile.files[0];
        showSelectedResume(file);
    });

    resumeDropzone.addEventListener("dragover", function (event) {
        event.preventDefault();
        resumeDropzone.classList.add("drag-active");
    });

    resumeDropzone.addEventListener("dragleave", function () {
        resumeDropzone.classList.remove("drag-active");
    });

    resumeDropzone.addEventListener("drop", function (event) {

        event.preventDefault();

        resumeDropzone.classList.remove("drag-active");

        const file = event.dataTransfer.files[0];

        if (file) {
            showSelectedResume(file);
        }

    });

}


function showSelectedResume(file) {

    if (!file || !selectedFile) {
        return;
    }

    const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type)) {

        selectedFile.innerHTML = `
            <span style="color:#68191E;">
                Please select a PDF or DOC/DOCX file.
            </span>
        `;

        return;
    }

    selectedFile.innerHTML = `
        <i class="fa-solid fa-file"></i>
        &nbsp;
        ${file.name}
    `;

}


if (analyzeResume) {

    analyzeResume.addEventListener("click", function () {

        if (
            !resumeFile ||
            !resumeFile.files.length
        ) {

            selectedFile.innerHTML = `
                <span style="color:#68191E;">
                    Please upload a resume first.
                </span>
            `;

            return;
        }

        analyzeResume.innerHTML = `
            Analyzing...
            <i class="fa-solid fa-spinner fa-spin"></i>
        `;

        analyzeResume.disabled = true;


        setTimeout(function () {

            analyzeResume.innerHTML = `
                Analysis Complete
                <i class="fa-solid fa-check"></i>
            `;

            analyzeResume.disabled = false;


            const resumeScore =
                document.getElementById("resumeScore");

            const scoreStatus =
                document.getElementById("scoreStatus");


            if (resumeScore) {
                resumeScore.textContent = "86";
            }

            if (scoreStatus) {
                scoreStatus.textContent =
                    "STRONG PROFILE";
            }

        }, 1500);

    });

}
/* =========================================================
   PP PORTFOLIO — GLOBAL INTERACTIONS
========================================================= */


/* =========================================================
   SMOOTH SCROLL
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (
            !targetId ||
            targetId === "#"
        ) {
            return;
        }

        const target =
            document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements = document.querySelectorAll(
    ".section-label, " +
    ".resume-heading, " +
    ".resume-analyzer-box, " +
    ".resume-project-info, " +
    ".contact-main, " +
    ".contact-links, " +
    ".contact-cta"
);


const revealObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add(
                    "is-visible"
                );

                revealObserver.unobserve(
                    entry.target
                );

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(function (element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});
/* =========================================================
   NAVBAR ACTIVE SECTION
========================================================= */

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(
    'nav a[href^="#"], header a[href^="#"]'
);

const navObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const currentId = entry.target.getAttribute("id");

                navLinks.forEach(function (link) {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + currentId
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },

    {
        threshold: 0.45
    }

);

sections.forEach(function (section) {

    navObserver.observe(section);

});
/* =========================================================
   MOBILE MENU
========================================================= */

const mobileMenuButton =
    document.getElementById("mobileMenuButton");

const mobileMenu =
    document.querySelector("nav ul");


if (
    mobileMenuButton &&
    mobileMenu
) {

    mobileMenuButton.addEventListener(
        "click",
        function () {

            mobileMenu.classList.toggle(
                "mobile-open"
            );

            mobileMenuButton.classList.toggle(
                "menu-open"
            );

        }
    );


    /* Close menu after clicking a link */

    mobileMenu
        .querySelectorAll("a")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    mobileMenu.classList.remove(
                        "mobile-open"
                    );

                    mobileMenuButton.classList.remove(
                        "menu-open"
                    );

                }
            );

        });

}