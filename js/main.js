
const GITHUB_USERNAME = "kimchaeyeong22";
const projectsContainer = document.querySelector("#projects-container");

async function fetchRepositories() {
    // 로딩 메시지 표시
    projectsContainer.textContent = "프로젝트 정보를 불러오는 중...";

    try {
        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos`
        );

        if (!response.ok) {
            throw new Error("GitHub API 요청 실패");
        }

        const repos = await response.json();

        const portfolioRepo = repos.filter(
            repo => repo.name === "Codyssey-Repository-Portfolio"
        );

        // 프로젝트가 없는 경우
        if (portfolioRepo.length === 0) {
            projectsContainer.textContent = "등록된 프로젝트가 없습니다.";
            return;
        }

        // 프로젝트 출력
        projectsContainer.innerHTML = portfolioRepo.map(repo => `
            <article class="project-card">
                <h3>${repo.name}</h3>
                <p>${repo.description || "프로젝트 설명이 없습니다."}</p>
                <p>사용 언어: ${repo.language || "정보 없음"}</p>
                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
                    GitHub에서 보기
                </a>
            </article>
        `).join("");

    } catch (error) {
        console.error("저장소 불러오기 오류:", error);
        projectsContainer.textContent =
            "프로젝트를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
    }
}

fetchRepositories();




// Contact Form
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "모든 항목을 입력해 주세요.";
        formStatus.style.color = "red";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formStatus.textContent = "올바른 이메일 형식을 입력해 주세요.";
        formStatus.style.color = "red";
        return;
    }

    formStatus.textContent = "메시지가 정상적으로 제출되었습니다!";
    formStatus.style.color = "green";

    contactForm.reset();
});


// Dark Mode Toggle
const themeToggle = document.querySelector("#theme-toggle");

// 저장된 테마 불러오기
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
    themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";
}

// 테마 변경 및 저장
themeToggle.addEventListener("click", function() {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    themeToggle.textContent = newTheme === "dark" ? "☀️" : "🌙";
});



// Mobile Hamburger Menu
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#nav-menu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Header Scroll Effect
const header = document.querySelector("header");

window.addEventListener("scroll", function() {
    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Scroll to Top Button
const scrollTopButton = document.querySelector("#scroll-top");

// 스크롤 위치에 따라 버튼 표시
window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        scrollTopButton.style.display = "block";
    } else {
        scrollTopButton.style.display = "none";
    }
});

// 버튼 클릭 시 맨 위로 이동
scrollTopButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Scroll Animation - Intersection Observer
const fadeElements = document.querySelectorAll(
    "#about, #skills, #projects, #contact"
);

const observer = new IntersectionObserver(
    function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.2
    }
);

// 애니메이션 대상에 fade-in 클래스 적용
fadeElements.forEach(element => {
    element.classList.add("fade-in");
    observer.observe(element);
});