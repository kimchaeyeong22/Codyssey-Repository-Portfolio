
const GITHUB_USERNAME = "kimchaeyeong22";

async function fetchRepositories() {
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

        const projectsContainer = document.querySelector("#projects-container");

        if (portfolioRepo.length === 0) {
    projectsContainer.textContent = "등록된 프로젝트가 없습니다.";
    return;
    }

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
    }
}

fetchRepositories();



