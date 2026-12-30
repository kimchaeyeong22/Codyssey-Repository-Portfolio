# 개인 포트폴리오 웹사이트 (Personal Portfolio Website)

## 1. 프로젝트 소개

HTML, CSS, JavaScript를 활용하여 제작한 개인 포트폴리오 웹사이트입니다.

웹 개발 학습 과정에서 익힌 기술을 실제 웹사이트에 적용하고, 프로젝트와 기술 역량을 소개하기 위해 제작했습니다.

반응형 웹 디자인을 적용하여 PC와 모바일 환경에서 모두 사용할 수 있도록 구성했으며, JavaScript를 활용한 다양한 사용자 인터랙션과 GitHub API 연동 기능을 구현했습니다.

- **프로젝트명:** Personal Portfolio Website
- **개발 목적:** 웹 개발 기술 학습 및 개인 포트폴리오 제작
- **개발 언어:** HTML, CSS, JavaScript
- **배포 환경:** GitHub Pages

### 배포 주소

[포트폴리오 웹사이트 바로가기](https://kimchaeyeong22.github.io/Codyssey-Repository-Portfolio/)

### GitHub 저장소

[Codyssey-Repository-Portfolio](https://github.com/kimchaeyeong22/Codyssey-Repository-Portfolio)

---

## 2. 개발 환경 및 사용 기술

| 기술 | 활용 내용 |
|---|---|
| HTML5 | 웹페이지 구조 및 콘텐츠 구성 |
| CSS3 | 레이아웃, 디자인, 반응형 스타일 구현 |
| JavaScript | 사용자 인터랙션 및 동적 기능 구현 |
| Fetch API | GitHub API 데이터 요청 |
| Async/Await | 비동기 데이터 처리 |
| DOM API | HTML 요소 선택 및 동적 변경 |
| Intersection Observer | 스크롤 애니메이션 구현 |
| LocalStorage | 다크 모드 설정 저장 |
| Git | 소스 코드 버전 관리 |
| GitHub | 프로젝트 저장소 관리 |
| GitHub Pages | 정적 웹사이트 배포 |

---

## 3. 프로젝트 디렉터리 구조

```text
portfolio/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── app.js
│
├── images/
│
├── screenshots/
│
└── README.md
```

<img width="430" height="361" alt="스크린샷 2026-12-08 124159" src="https://github.com/user-attachments/assets/64794b1c-37a9-4426-be82-c7b983afaa80" />


### 파일별 역할

- `index.html`: 웹페이지의 기본 구조와 콘텐츠를 작성합니다.
- `css/styles.css`: 색상, 레이아웃, 반응형 디자인 및 애니메이션을 관리합니다.
- `js/app.js`: GitHub API 연동, 다크 모드, 모바일 메뉴, 스크롤 기능 및 연락처 폼을 처리합니다.
- `images/`: 웹사이트에 사용할 이미지 파일을 관리합니다.
- `screenshots/`: 프로젝트 실행 화면을 저장합니다.
- `README.md`: 프로젝트 소개와 개발 내용 및 사용 기술을 설명합니다.

---

## 4. 웹 개발 기초 개념 및 HTML 구조 이해

### 4-1. 웹 개발의 기본 구성 요소

웹페이지는 HTML, CSS, JavaScript 세 가지 기술을 중심으로 구성됩니다.

| 기술 | 역할 | 주요 기능 |
|---|---|---|
| HTML | 웹페이지의 구조 | 제목, 문단, 메뉴, 버튼, 입력 폼 구성 |
| CSS | 웹페이지의 디자인 | 색상, 글꼴, 여백, 레이아웃, 반응형 디자인 |
| JavaScript | 웹페이지의 동작 | 버튼 이벤트, 메뉴 전환, 데이터 처리, API 연동 |

각 기술의 역할을 비유하면 다음과 같습니다.

- HTML: 웹페이지의 뼈대
- CSS: 웹페이지의 외관과 디자인
- JavaScript: 웹페이지의 기능과 동작

### 4-2. HTML 문서의 기본 구조

HTML 문서는 크게 `head`와 `body` 영역으로 구분됩니다.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Portfolio</title>
    <link rel="stylesheet" href="css/styles.css">
    <script src="js/app.js" defer></script>
</head>
<body>
    <!-- 웹페이지 콘텐츠 -->
</body>
</html>
```

| 태그 및 속성 | 역할 |
|---|---|
| `<!DOCTYPE html>` | HTML5 문서임을 선언 |
| `<html>` | HTML 문서 전체를 감싸는 최상위 요소 |
| `<head>` | 문서 설정 및 외부 파일 연결 |
| `<body>` | 실제 화면에 표시되는 콘텐츠 |
| `<meta charset="UTF-8">` | 한글 및 다양한 문자 표현 |
| `viewport` | 모바일 화면 크기에 맞춘 표시 설정 |
| `<title>` | 브라우저 탭에 표시되는 제목 |
| `<link>` | CSS 파일 연결 |
| `<script>` | JavaScript 파일 연결 |
| `defer` | HTML 분석이 끝난 뒤 JavaScript 실행 |

### 4-3. 시맨틱 HTML(Semantic HTML)

시맨틱 HTML은 태그에 의미를 부여하여 웹페이지의 구조를 명확하게 작성하는 방식입니다.

본 프로젝트에서는 다음과 같은 시맨틱 태그를 활용했습니다.

| 태그 | 역할 | 프로젝트 적용 |
|---|---|---|
| `<header>` | 웹페이지 상단 영역 | 사이트 제목 및 메뉴 |
| `<nav>` | 내비게이션 영역 | Home, About, Skills 등의 메뉴 |
| `<main>` | 주요 콘텐츠 영역 | 포트폴리오 본문 |
| `<section>` | 주제별 콘텐츠 영역 | Hero, About, Skills, Projects, Contact |
| `<article>` | 독립적인 콘텐츠 | 프로젝트 카드 |
| `<footer>` | 웹페이지 하단 영역 | 저작권 및 하단 정보 |

시맨틱 태그를 사용하면 HTML 구조를 이해하기 쉬워지고 검색엔진과 보조 기술이 콘텐츠의 의미를 파악하는 데 도움이 됩니다.

### 4-4. 주요 HTML 태그와 속성

| 태그 및 속성 | 설명 |
|---|---|
| `<h1>` ~ `<h6>` | 제목의 계층 표현 |
| `<p>` | 문단 작성 |
| `<div>` | 콘텐츠 영역 그룹화 |
| `<span>` | 문장 내부 요소 그룹화 |
| `<ul>`, `<li>` | 순서 없는 목록과 항목 |
| `<a>` | 다른 페이지 또는 위치로 이동하는 링크 |
| `<button>` | 특정 기능을 실행하는 버튼 |
| `<form>` | 사용자 입력 영역 |
| `<label>` | 입력 항목의 이름 |
| `<input>` | 한 줄 입력 필드 |
| `<textarea>` | 여러 줄 입력 필드 |
| `id` | 특정 요소를 식별하는 고유한 이름 |
| `class` | 여러 요소에 공통으로 적용하는 이름 |
| `href` | 링크의 이동 목적지 |
| `src` | 외부 파일의 경로 |
| `required` | 필수 입력 지정 |
| `placeholder` | 입력 안내 문구 |
| `aria-label` | 보조 기술을 위한 요소 설명 |

### 4-5. ID와 CLASS의 차이

HTML 요소를 CSS와 JavaScript에서 선택하고 관리하기 위해 `id`와 `class`를 사용합니다.

```html
<section id="projects">
    <article class="project-card">프로젝트 1</article>
    <article class="project-card">프로젝트 2</article>
</section>
```

| 구분 | ID | CLASS |
|---|---|---|
| 목적 | 특정 요소 식별 | 여러 요소 그룹화 |
| HTML 작성 | `id="projects"` | `class="project-card"` |
| CSS 선택자 | `#projects` | `.project-card` |
| 주요 특징 | 문서 내 고유하게 사용 | 여러 요소에 반복 사용 가능 |

### 4-6. HTML과 JavaScript의 연결

HTML은 웹페이지의 구조를 만들고, JavaScript는 HTML 요소를 선택하여 기능을 실행합니다.

```javascript
const themeToggle = document.querySelector("#theme-toggle");

themeToggle.addEventListener("click", function() {
    console.log("버튼 클릭");
});
```

주요 JavaScript 메서드와 역할은 다음과 같습니다.

| 메서드 | 역할 |
|---|---|
| `querySelector()` | CSS 선택자를 이용해 첫 번째 요소 선택 |
| `querySelectorAll()` | 조건에 맞는 모든 요소 선택 |
| `addEventListener()` | 클릭, 입력 등의 이벤트 감지 |
| `classList.add()` | 클래스 추가 |
| `classList.remove()` | 클래스 제거 |
| `classList.toggle()` | 클래스 추가 및 제거 전환 |
| `setAttribute()` | HTML 속성 설정 |
| `textContent` | 요소의 텍스트 변경 |

### 4-6-1. addEventListener()를 사용하는 이유

본 프로젝트에서는 HTML 요소의 이벤트를 처리할 때 `onclick` 대신 JavaScript의 `addEventListener()`를 사용했습니다.

두 방식 모두 클릭 이벤트를 처리할 수 있지만, 이벤트를 등록하고 관리하는 방법에 차이가 있습니다.

**1) onclick 방식**

`onclick`은 HTML 요소의 클릭 이벤트에 실행할 함수를 지정하는 방식입니다.

```html
<button onclick="changeTheme()">테마 변경</button>
```

또는 JavaScript에서 다음과 같이 작성할 수도 있습니다.

```javascript
themeToggle.onclick = function() {
    // 다크 모드 전환
};
```

**2) addEventListener() 방식**

`addEventListener()`는 특정 요소에 이벤트 리스너를 등록하여 사용자의 동작을 감지하고 지정한 함수를 실행하는 방식입니다.

```javascript
themeToggle.addEventListener("click", function() {
    // 다크 모드 전환
});
```

**3) onclick과 addEventListener()의 차이점**

| 비교 항목 | onclick | addEventListener() |
|---|---|---|
| 이벤트 등록 | 이벤트 속성에 함수 지정 | 이벤트 리스너 등록 |
| HTML과 JavaScript 분리 | HTML 인라인 방식에서는 분리하기 어려움 | JavaScript 파일에서 별도로 관리 가능 |
| 여러 이벤트 처리 함수 등록 | 같은 onclick 속성에 새 함수를 지정하면 기존 함수가 대체됨 | 서로 다른 리스너를 여러 개 등록 가능 |
| 이벤트 옵션 | 별도 옵션 설정이 제한적 | capture, once, passive 등의 옵션 설정 가능 |
| 이벤트 제거 | onclick에 null을 할당하는 방식 | removeEventListener() 사용 |

**4) onclick 방식의 한계점**

`onclick` 방식에는 다음과 같은 한계가 있습니다.

1. **코드 분리의 어려움:** HTML에 직접 작성하면 구조를 담당하는 HTML과 동작을 담당하는 JavaScript가 한곳에 섞여 코드 관리가 어려워질 수 있습니다.
2. **기존 이벤트 함수의 대체:** 하나의 요소에 `onclick`으로 새로운 함수를 지정하면 이전에 지정한 함수가 대체됩니다. 따라서 여러 기능을 독립적으로 등록하고 관리하기 어렵습니다.
3. **이벤트 옵션 설정의 제한:** 이벤트 전파 단계나 한 번만 실행하는 등의 세부적인 이벤트 옵션을 지정하기 어렵습니다.
4. **유지보수의 불편함:** 기능이 많아질수록 HTML 내부의 이벤트 코드가 복잡해지고 수정해야 할 위치를 파악하기 어려워질 수 있습니다.

**5) 본 프로젝트에서 addEventListener()를 선택한 이유**

본 프로젝트에서는 다음과 같은 이유로 `addEventListener()`를 선택했습니다.

1. **관심사의 분리:** HTML은 웹페이지의 구조를 담당하고 JavaScript는 이벤트와 기능을 담당하도록 역할을 분리했습니다.
2. **유지보수성:** HTML과 JavaScript 코드가 분리되어 있어 기능을 수정하거나 추가하기 쉽습니다.
3. **다중 이벤트 등록:** 하나의 요소에 여러 이벤트 리스너를 독립적으로 등록할 수 있어 기능별 이벤트 관리가 편리합니다.
4. **이벤트 옵션 활용:** 필요에 따라 이벤트 실행 시점이나 실행 횟수 등을 세부적으로 제어할 수 있습니다.
5. **이벤트위임(Event Delegation):** 부모 요소에 이벤트 리스너를 등록하고 이벤트 전파를 활용하면 여러 자식 요소의 이벤트를 하나의 리스너로 처리할 수 있습니다. 다만 본 프로젝트에서는 주로 각 요소에 직접 이벤트 리스너를 등록했습니다.

이러한 이유로 `addEventListener()`를 사용하여 HTML 구조와 JavaScript 동작을 분리하고, 이벤트 처리의 확장성과 코드의 가독성 및 유지보수성을 높였습니다.

### 4-6-2. 번외: 다른 방식

### 4-6-2-1. 인라인 이벤트 방식

```
<button onclick="changeTheme()">테마 변경</button>
```
### 4-6-2-2. addEventListener 방식

```
button.addEventListener("click", changeTheme);
```

### 4-6-2-3. 이벤트위임 (Event Delegation)

```
parent.addEventListener("click", function(event) {
    if (event.target.matches("button")) {
        console.log("버튼 클릭");
    }
});
```

### 4-6-3. ES6+ 주요 문법 이해

ES6(ECMAScript 2015)는 JavaScript의 문법과 기능을 개선한 표준 버전입니다. ES6 이후에도 여러 기능이 추가되었으며, 이러한 최신 JavaScript 문법을 통틀어 ES6+라고 표현합니다.

본 프로젝트에서는 코드의 가독성과 유지보수성을 높이기 위해 다음 문법을 활용했습니다.

**1) const와 let**

변수를 선언할 때 사용하는 키워드입니다.

```javascript
const GITHUB_USERNAME = "kimchaeyeong22";
let count = 0;
```

- `const`: 변수에 다른 값을 다시 할당할 수 없도록 선언합니다.
- `let`: 변수에 새로운 값을 다시 할당할 수 있도록 선언합니다.
- 가능하면 값이 재할당되지 않는 변수에는 `const`를 사용하고, 값이 변경되어야 하는 변수에는 `let`을 사용합니다.

참고로 `const`로 선언한 객체나 배열은 내부 속성이나 요소를 변경할 수 있지만, 변수 자체에 다른 객체나 배열을 다시 할당할 수는 없습니다.

**2) 화살표 함수(Arrow Function)**

화살표 함수는 `function` 키워드 대신 `=>`를 사용하여 함수를 간결하게 작성하는 문법입니다.

```javascript
const portfolioRepo = repos.filter(
    repo => repo.name === "Codyssey-Repository-Portfolio"
);
```

- `repo`: 배열에서 현재 검사하는 저장소 객체입니다.
- `=>`: 화살표 함수의 매개변수와 실행 내용을 구분합니다.
- `repo.name === "Codyssey-Repository-Portfolio"`: 저장소 이름이 지정한 이름과 일치하는지 확인합니다.

본 프로젝트에서는 `filter()`의 조건을 간결하게 작성하는 데 활용했습니다.

**3) 템플릿 리터럴(Template Literal)**

백틱(`)을 사용하여 문자열을 작성하고 `${}` 안에 변수나 표현식을 삽입하는 문법입니다.

```javascript
const apiUrl = `https://api.github.com/users/${GITHUB_USERNAME}/repos`;
```

일반 문자열을 `+` 연산자로 연결하는 것보다 읽기 쉽고, 변수나 표현식을 문자열 안에 자연스럽게 포함할 수 있습니다.

본 프로젝트에서는 GitHub 사용자 이름을 API 요청 주소에 삽입하는 데 활용했습니다.

**4) 배열 메서드 map()과 filter()**

배열에 저장된 데이터를 조건에 따라 검색하거나 새로운 형태로 변환할 때 사용하는 메서드입니다.

```javascript
const portfolioRepo = repos.filter(
    repo => repo.name === "Codyssey-Repository-Portfolio"
);
```

`filter()`는 조건에 맞는 요소만 모아 새로운 배열을 반환합니다.

```javascript
const projectCards = portfolioRepo.map(repo => `
    <article class="project-card">
        <h3>${repo.name}</h3>
        <p>${repo.description || "프로젝트 설명이 없습니다."}</p>
    </article>
`);
```

`map()`은 배열의 각 요소를 지정한 형태로 변환하여 새로운 배열을 반환합니다.

본 프로젝트에서는 `filter()`로 특정 GitHub 저장소를 찾고, `map()`으로 프로젝트 정보를 HTML 카드 형태로 변환했습니다.



**5) 구조분해 할당(Destructuring Assignment)**

구조분해 할당은 객체나 배열에 저장된 값을 각각의 변수에 간단하게 저장할 수 있는 JavaScript 문법입니다.

본 프로젝트에서는 Intersection Observer의 콜백 함수에서 구조분해 할당을 활용했습니다.

```javascript
entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) {
        target.classList.add("visible");
        observer.unobserve(target);
    }
});
```

기존에는 객체의 속성에 접근하기 위해 `entry.isIntersecting`, `entry.target`과 같이 작성할 수 있지만, 구조분해 할당을 사용하면 필요한 값을 바로 꺼내서 사용할 수 있습니다.

- `isIntersecting`: 감시 대상 요소가 화면에 들어왔는지 확인하는 값입니다.
- `target`: 현재 감시하고 있는 HTML 요소입니다.
- `{ isIntersecting, target }`: 객체에서 필요한 두 가지 속성을 변수로 가져옵니다.

**구조분해 할당을 사용하는 이유**

1. 객체에 저장된 필요한 값을 간결하게 가져올 수 있습니다.
2. 반복적인 객체 속성 접근을 줄일 수 있습니다.
3. 코드의 가독성과 유지보수성을 높일 수 있습니다.




### 4-6-4. ES6+ 문법을 사용하는 이유

ES6+ 문법을 활용하면 다음과 같은 장점이 있습니다.

1. **가독성 향상:** 화살표 함수와 템플릿 리터럴을 사용하여 코드를 간결하게 작성할 수 있습니다.
2. **유지보수성 향상:** `const`와 `let`을 구분하여 변수의 재할당 가능 여부를 명확하게 관리할 수 있습니다.
3. **데이터 처리 편의성:** `map()`과 `filter()`를 사용하여 배열 데이터를 검색하고 변환할 수 있습니다.
4. **코드 구조 개선:** 최신 JavaScript 문법을 활용하여 반복적이고 복잡한 코드를 줄일 수 있습니다.




### 4-7. 웹 개발의 기본 작업 순서

본 프로젝트는 다음과 같은 순서로 제작했습니다.

1. **HTML 구조 설계:** 웹페이지의 전체 영역과 콘텐츠 구성
2. **HTML 작성:** 제목, 문단, 메뉴, 버튼, 입력 폼 구현
3. **CSS 디자인:** 색상, 글꼴, 레이아웃 및 반응형 디자인 적용
4. **JavaScript 기능 구현:** 이벤트 처리, 다크 모드, 메뉴 전환 등
5. **API 연동:** GitHub 저장소 정보 가져오기
6. **기능 테스트:** PC와 모바일 화면 및 예외 상황 확인
7. **GitHub 업로드:** Git을 이용한 변경 이력 관리
8. **웹사이트 배포:** GitHub Pages를 이용한 웹사이트 공개

이러한 구조를 이해하면 HTML, CSS, JavaScript가 서로 어떤 역할을 담당하고 어떻게 연결되는지 파악할 수 있습니다.

---


## 5. 웹사이트 주요 구성

웹사이트는 다음 영역으로 구성했습니다.

### 5-1. Header 및 Navigation

- 웹사이트 상단에 로고와 메뉴를 배치했습니다.
- Home, About, Skills, Projects, Contact 영역으로 이동할 수 있습니다.
- 모바일 환경에서는 햄버거 메뉴를 사용하도록 구현했습니다.
- 스크롤 위치가 60px을 초과하면 헤더에 그림자가 표시됩니다.

### 5-2. Hero

- 웹사이트 첫 화면에 해당합니다.
- 포트폴리오의 주요 제목과 소개 문구를 표시합니다.

### 5-3. About

- 개발자 소개 및 학습 목표를 설명합니다.

### 5-4. Skills

- 학습한 개발 기술과 도구를 소개합니다.
- HTML, CSS, JavaScript, Python, Git 등의 기술을 정리했습니다.

### 5-5. Projects

- GitHub API를 활용하여 프로젝트 정보를 불러옵니다.
- 저장소 이름, 프로젝트 설명, 사용 언어 및 GitHub 링크를 표시합니다.

### 5-6. Contact

- 이름, 이메일, 메시지를 입력할 수 있는 연락처 폼을 구성했습니다.
- 필수 입력 항목과 이메일 형식을 검증합니다.

### 5-7. Footer

- 웹사이트 하단에 위치하며 페이지의 마무리 영역을 담당합니다.

---

## 6. CSS 레이아웃 설계: Flexbox와 Grid

본 프로젝트에서는 요소의 배치 목적에 따라 Flexbox와 CSS Grid를 구분하여 사용했습니다.

### 6-1. Flexbox (1차원 레이아웃)

Flexbox는 가로 또는 세로 중 하나의 방향을 기준으로 요소를 정렬하는 데 적합합니다.

본 프로젝트에서는 다음과 같은 요소의 정렬에 활용했습니다.

- Header 내부의 로고, 메뉴, 버튼 배치
- Navigation 메뉴의 가로 및 세로 정렬
- 카드 내부 요소의 간격과 정렬

### 6-2. CSS Grid (2차원 레이아웃)

CSS Grid는 행과 열을 동시에 활용하여 요소를 격자 형태로 배치하는 데 적합합니다.

본 프로젝트에서는 프로젝트 카드 목록처럼 여러 요소를 행과 열로 정렬하는 레이아웃에 활용했습니다.

### 6-3. Flexbox와 Grid의 선택 기준

| 구분 | Flexbox | CSS Grid |
|---|---|---|
| 레이아웃 차원 | 1차원 | 2차원 |
| 배치 기준 | 하나의 주축 | 행과 열 |
| 주요 목적 | 요소 정렬 및 간격 조절 | 격자형 영역 구성 |
| 활용 예시 | 헤더 및 메뉴 정렬 | 프로젝트 카드 배치 |

Flexbox는 한 방향으로 요소를 정렬할 때, Grid는 행과 열을 함께 고려하여 여러 요소를 배치할 때 선택했습니다.

이를 통해 각 영역의 목적에 적합한 레이아웃을 구성하고 다양한 화면 크기에 대응할 수 있도록 했습니다.

## 7. 주요 기능 및 작동 원리

### 7-1. 반응형 웹 디자인 (Responsive Web Design)

CSS Media Query를 사용하여 화면 크기에 따라 레이아웃이 변경되도록 구현했습니다.

```css
@media (max-width: 767px) {
    /* 모바일 화면 */
}

@media (min-width: 768px) {
    /* 태블릿 이상 */
}

@media (min-width: 1024px) {
    /* 데스크톱 */
}
```

화면 너비에 따라 콘텐츠의 배치와 크기를 조정하여 다양한 기기에서 사용할 수 있도록 했습니다.

### 7-1-2. 모바일 퍼스트(Mobile First) 설계

본 프로젝트는 모바일 환경을 우선 고려하는 모바일 퍼스트 접근 방식을 적용했습니다. 기본 CSS에서 작은 화면에 적합한 레이아웃을 구성하고, `min-width` 미디어쿼리를 활용하여 태블릿과 데스크톱 화면에 맞게 점진적으로 확장했습니다.

이러한 방식은 모바일 기기에서 핵심 콘텐츠를 우선 제공하고, 화면 크기에 따라 필요한 스타일만 추가할 수 있어 반응형 레이아웃의 관리와 유지보수에 도움이 됩니다.

모바일 퍼스트 설계는 작은 화면에 필요한 기본 레이아웃과 핵심 콘텐츠를 먼저 구성하므로, 모바일 환경에서 불필요한 데스크톱 전용 스타일을 적용하고 다시 수정하는 과정을 줄일 수 있습니다.

또한 기본 CSS를 핵심 구조 중심으로 단순하게 작성하고, `min-width` 미디어쿼리를 통해 태블릿과 데스크톱에 필요한 스타일만 점진적으로 추가합니다. 이를 통해 CSS 규칙의 중복과 복잡한 재정의를 줄이고 유지보수하기 쉬운 구조를 만들 수 있습니다.

모바일 사용자가 처음 접하는 화면에 필요한 콘텐츠를 우선 배치하여 화면 구성의 진입점을 단순화하고, 작은 화면에서도 핵심 정보를 쉽게 확인할 수 있도록 설계했습니다.

단, 모바일 퍼스트 방식 자체가 웹사이트의 로딩 속도를 자동으로 향상시키는 것은 아니며, 실제 성능은 이미지 용량, JavaScript 실행량, CSS 구성 등에도 영향을 받습니다.

### 7-2. 모바일 햄버거 메뉴

<img width="1009" height="1062" alt="스크린샷 2026-12-09 122522" src="https://github.com/user-attachments/assets/7b6f726a-9d9f-4cf9-a509-64c445bfa850" />

(햄버거 메뉴가 적용된 모바일 화면)


모바일 화면에서는 햄버거 버튼을 표시하고, 버튼을 클릭하면 메뉴가 열리거나 닫히도록 구현했습니다.

주요 사용 기술:
- `addEventListener()`
- `classList.toggle()`
- `classList.contains()`
- `setAttribute()`

`classList.toggle()`을 사용하여 메뉴의 `active` 클래스를 전환합니다.

또한 `aria-expanded` 속성을 변경하여 메뉴의 열림 상태를 접근성 정보로 제공합니다.

### 6-3. 부드러운 스크롤 이동

CSS의 `scroll-behavior` 속성을 사용했습니다.

```css
html {
    scroll-behavior: smooth;
}
```

내비게이션 메뉴를 클릭하면 해당 영역으로 부드럽게 이동합니다.

### 7-4. 스크롤에 따른 헤더 효과

JavaScript의 `scroll` 이벤트와 `window.scrollY`를 활용했습니다.

스크롤 위치가 60px을 초과하면 헤더에 `scrolled` 클래스를 추가하고, 최상단으로 돌아오면 클래스를 제거합니다.

```javascript
window.addEventListener("scroll", function() {
    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
```

CSS의 `transition`과 `box-shadow`를 사용하여 자연스러운 그림자 효과를 구현했습니다.

### 7-5. 맨 위로 이동 버튼 (Scroll to Top)

<img width="1100" height="993" alt="스크린샷 2026-12-09 130632" src="https://github.com/user-attachments/assets/1c5c6cef-05d6-4e20-92cd-bba0e7ec7a57" />
(맨 위로 버튼이 적용된 화면)


페이지를 300px 이상 스크롤하면 화면 오른쪽 아래에 버튼이 표시됩니다.

버튼을 클릭하면 `window.scrollTo()`를 사용하여 페이지 최상단으로 부드럽게 이동합니다.

```javascript
window.scrollTo({
    top: 0,
    behavior: "smooth"
});
```

### 7-6. 스크롤 애니메이션 (Intersection Observer)

Intersection Observer API를 활용하여 특정 영역이 화면에 들어올 때 애니메이션이 실행되도록 구현했습니다.

```javascript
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
```

주요 작동 원리:

1. `IntersectionObserver`가 대상 요소의 화면 진입 여부를 감지합니다.
2. `threshold: 0.2`를 설정하여 요소의 20% 이상이 화면에 들어오면 실행합니다.
3. `visible` 클래스를 추가하여 CSS 애니메이션을 실행합니다.
4. `unobserve()`를 사용하여 한 번 실행된 요소의 관찰을 중단합니다.

CSS의 `opacity`, `transform`, `transition`을 활용하여 요소가 아래에서 위로 자연스럽게 나타나도록 구성했습니다.

### 7-7. 다크 모드 (Dark Mode)

<img width="1686" height="1766" alt="스크린샷 2026-12-09 120417" src="https://github.com/user-attachments/assets/11d1002c-6772-4fa5-af25-bf9494983226" />

(다크 모드가 적용된 화면)


JavaScript와 CSS 변수를 활용하여 라이트 모드와 다크 모드를 전환할 수 있도록 구현했습니다.

CSS의 `.dark-mode` 클래스가 적용되면 다크 모드용 색상 변수가 활성화됩니다.

```css
:root {
    --background-color: #ffffff;
    --surface-color: #f5f5f5;
    --text-color: #222222;
}

.dark-mode {
    --background-color: #181818;
    --surface-color: #252525;
    --text-color: #ffffff;
}
```

`renderUI()` 함수에서 `classList.toggle()`을 사용하여 `STATE.theme` 값에 따라 `dark-mode` 클래스를 추가하거나 제거합니다. 테마 선택은 `localStorage`에 저장하여 새로고침 후에도 유지됩니다.

페이지가 처음 로드될 때는 CSS 파일이 적용되기 전에 `localStorage`의 테마를 읽고 `dark-mode` 클래스를 미리 추가하여 초기 화면이 라이트 모드로 잠깐 표시되는 현상을 방지합니다.

주요 사용 기술:
- CSS Custom Properties
- `classList.toggle()`
- `classList.add()`
- `localStorage.setItem()`
- `localStorage.getItem()`

### 7-8. GitHub API 연동

Fetch API를 사용하여 GitHub 사용자 저장소 정보를 비동기 방식으로 가져옵니다.

`async/await`를 사용하여 비동기 요청을 처리하고, `filter()`로 특정 저장소를 검색합니다.

```javascript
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
```

가져온 데이터는 `map()`을 사용하여 HTML 프로젝트 카드로 변환하고, `join("")`으로 하나의 문자열로 연결합니다.

표시하는 정보:
- 저장소 이름
- 프로젝트 설명
- 사용 언어
- GitHub 저장소 링크

### 7-9. GitHub API 예외 및 상태 처리

API 요청 과정에서 발생할 수 있는 상황을 구분하여 처리했습니다.

| 상황 | 처리 방법 |
|---|---|
| 데이터 요청 중 | 로딩 메시지 표시 |
| 정상적으로 데이터 수신 | 프로젝트 카드 표시 |
| 프로젝트가 없는 경우 | 안내 메시지 표시 |
| API 요청 실패 | 오류 메시지 표시 |

`try...catch`를 사용하여 API 요청 중 발생하는 오류를 처리하고, `catch`에서 사용자에게 오류 메시지를 표시하도록 구현했습니다.

### 7-10. 연락처 폼 유효성 검사

JavaScript를 사용하여 연락처 폼의 입력값을 검증합니다.

주요 검증 항목:

1. 이름 입력 여부 확인
2. 이메일 입력 여부 확인
3. 메시지 입력 여부 확인
4. 이메일 정규식을 활용한 형식 검사
5. 정상 입력 시 완료 메시지 표시 및 폼 초기화

<img width="846" height="644" alt="스크린샷 2026-12-08 161409" src="https://github.com/user-attachments/assets/cd0c48ea-0139-4775-8b74-728bc1d4c3b9" />


이메일 검증에는 정규표현식을 사용했습니다.

```javascript
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```

`preventDefault()`를 사용하여 기본 폼 제출 동작을 방지하고 JavaScript에서 입력값을 직접 검증합니다.

※ 현재 연락처 폼은 입력값 검증과 제출 완료 메시지를 보여주는 프런트엔드 기능입니다. 실제 이메일 전송 기능은 구현하지 않았습니다.

---

### ### 7-11. 중앙 상태 관리(State Management)

이번 프로젝트에서는 여러 UI 기능의 상태를 일관되게 관리하기 위해 중앙 `STATE` 객체를 구현했습니다.

기존에는 다크 모드, 모바일 메뉴, 헤더 스크롤 효과, 맨 위로 버튼이 각각 독립적으로 DOM을 변경하는 방식이었습니다. 이를 개선하기 위해 주요 UI 상태를 하나의 객체로 통합했습니다.

**1) 중앙 STATE 객체**

```javascript
const STATE = {
    theme: savedTheme === "dark" ? "dark" : "light",
    menuOpen: false,
    headerScrolled: window.scrollY > 60,
    scrollTopVisible: window.scrollY > 300
};
```

각 속성은 다음과 같은 UI 상태를 관리합니다.

| 상태 | 역할 |
|---|---|
| `theme` | 라이트 모드와 다크 모드 관리 |
| `menuOpen` | 모바일 메뉴 열림 및 닫힘 관리 |
| `headerScrolled` | 스크롤에 따른 헤더 그림자 표시 관리 |
| `scrollTopVisible` | 맨 위로 버튼 표시 여부 관리 |

**2) renderUI() 함수**

`renderUI()` 함수는 중앙 STATE 객체의 값을 읽어 실제 화면에 반영합니다.

```javascript
function renderUI() {
    document.documentElement.classList.toggle(
        "dark-mode",
        STATE.theme === "dark"
    );

    themeToggle.textContent = STATE.theme === "dark" ? "☀️" : "🌙";

    navMenu.classList.toggle("active", STATE.menuOpen);

    header.classList.toggle("scrolled", STATE.headerScrolled);

    scrollTopButton.style.display =
        STATE.scrollTopVisible ? "block" : "none";
}
```

상태가 변경될 때 `renderUI()`를 호출하여 관련 UI를 갱신하도록 구성했습니다.

**3) 상태 변경과 화면 갱신**

각 기능의 이벤트 리스너에서 STATE 값을 변경한 다음 `renderUI()`를 호출합니다.

- 다크 모드 버튼 클릭: `STATE.theme` 변경
- 모바일 메뉴 클릭: `STATE.menuOpen` 변경
- 스크롤 이벤트: `STATE.headerScrolled`, `STATE.scrollTopVisible` 변경

페이지가 처음 실행될 때도 `renderUI()`를 호출하여 초기 상태를 화면에 반영합니다.

**4) localStorage를 활용한 테마 저장**

다크 모드 설정은 `localStorage`에 저장하여 브라우저를 닫았다가 다시 접속해도 마지막으로 선택한 테마가 유지되도록 구현했습니다.

**5) 중앙 상태 관리의 장점**

- 상태를 한곳에서 관리하여 코드의 가독성과 유지보수성을 높일 수 있습니다.
- 상태 변경과 화면 갱신 과정을 일관되게 관리할 수 있습니다.
- 여러 UI 기능의 상태를 쉽게 파악하고 수정할 수 있습니다.
- 향후 React와 같은 프레임워크의 상태 관리 개념을 이해하는 데 도움이 됩니다.

※ 본 프로젝트에서는 순수 JavaScript로 상태 변경 후 `renderUI()`를 직접 호출하는 방식을 사용했습니다. React처럼 상태 변경만으로 자동 렌더링되는 구조는 아닙니다.

## 8. 테스트 및 검증 결과

구현한 기능이 정상적으로 작동하는지 브라우저에서 직접 확인했습니다.

| 테스트 항목 | 테스트 내용 | 결과 |
|---|---|---|
| 반응형 레이아웃 | 모바일 화면에서 레이아웃 확인 | 통과 |
| 햄버거 메뉴 | 메뉴 열기 및 닫기 | 통과 |
| 부드러운 스크롤 | 내비게이션 메뉴 이동 | 통과 |
| 헤더 스크롤 효과 | 60px 초과 시 그림자 표시 | 통과 |
| 맨 위로 이동 | 300px 초과 시 버튼 표시 및 이동 | 통과 |
| Intersection Observer | 화면 진입 시 애니메이션 실행 | 통과 |
| 다크 모드 | 테마 전환 및 새로고침 후 유지 | 통과 |
| GitHub API 정상 요청 | 프로젝트 카드 표시 | 통과 |
| GitHub API 오류 처리 | 잘못된 사용자 이름으로 요청 실패 확인 | 통과 |
| GitHub API 빈 결과 | 존재하지 않는 저장소 이름으로 검색 | 통과 |
| 연락처 폼 | 빈 항목 및 잘못된 이메일 검증 | 통과 |
| GitHub Pages | 배포된 웹사이트 접속 확인 | 통과 |

---

## 9. Git 및 GitHub 관리

Git을 사용하여 프로젝트의 변경 사항을 관리하고 GitHub 원격 저장소에 업로드했습니다.

주요 명령어:

```powershell
# Git 저장소 초기화
git init

# 원격 저장소 연결
git remote add origin https://github.com/kimchaeyeong22/Codyssey-Repository-Portfolio.git

# 변경 파일 추가
git add .

# 커밋
git commit -m "Initial commit: Portfolio website"

# GitHub에 업로드
git push -u origin master

# 이후 변경 사항 업로드
git add .
git commit -m "Add portfolio features and improvements"
git push

# 작업 상태 확인
git status
```

GitHub Pages를 이용하여 별도의 서버 구축 없이 정적 웹사이트를 배포했습니다.

---

## 10. GitHub Pages 배포

GitHub 저장소의 Settings에서 Pages를 설정했습니다.

- Source: Deploy from a branch
- Branch: master
- Folder: / (root)

배포 완료 후 다음 주소에서 웹사이트에 접속할 수 있습니다.

**배포 주소:**  
https://kimchaeyeong22.github.io/Codyssey-Repository-Portfolio/

---

## 11. 프로젝트를 통해 배운 점

이번 프로젝트를 통해 HTML, CSS, JavaScript의 기본 문법을 실제 웹사이트에 적용하는 경험을 쌓았습니다.

특히 다음과 같은 내용을 학습했습니다.

1. HTML 시맨틱 구조를 활용하여 웹페이지의 영역을 구분하는 방법을 익혔습니다.
2. CSS 변수를 활용하여 색상과 디자인을 일관성 있게 관리하는 방법을 배웠습니다.
3. Media Query를 활용하여 화면 크기에 따라 레이아웃을 변경하는 반응형 웹 디자인을 구현했습니다.
4. JavaScript의 DOM API와 이벤트 리스너를 사용하여 사용자와 상호작용하는 기능을 만들었습니다.
5. Fetch API와 Async/Await를 사용하여 외부 API 데이터를 비동기 방식으로 가져오는 방법을 익혔습니다.
6. `map()`, `filter()` 등의 배열 메서드를 활용하여 데이터를 가공하고 화면에 출력했습니다.
7. LocalStorage를 사용하여 사용자 설정을 브라우저에 저장하고 유지하는 방법을 배웠습니다.
8. Intersection Observer API를 사용하여 스크롤 위치에 따라 애니메이션을 실행하는 방법을 익혔습니다.
9. Git과 GitHub를 활용하여 소스 코드를 관리하고 GitHub Pages로 웹사이트를 배포하는 과정을 경험했습니다.
10. 기능 구현뿐 아니라 오류 처리와 다양한 테스트 상황을 고려하는 것이 중요하다는 점을 배웠습니다.

---

## 12. 결론

이번 프로젝트는 웹 개발의 기본 기술을 실제 결과물로 연결하는 것을 목표로 진행했습니다.

단순히 정적인 웹페이지를 제작하는 데 그치지 않고, 반응형 디자인, 다크 모드, 스크롤 애니메이션, GitHub API 연동 등 다양한 기능을 직접 구현했습니다.

또한 기능별 테스트를 통해 정상 작동 여부와 예외 상황을 확인하고, GitHub Pages를 이용하여 실제 웹사이트로 배포했습니다.

앞으로도 새로운 기술을 학습하고 기존 기능을 개선하면서 지속적으로 포트폴리오를 발전시켜 나갈 계획입니다.
