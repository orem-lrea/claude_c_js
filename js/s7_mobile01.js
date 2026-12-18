// 노엘마켓 모바일 메인
// CSS 선택자로만 DOM 요소를 선택합니다.
const heroSlider = document.querySelector(".hero-slider");
const heroTrack = document.querySelector(".hero-track");
const heroSlides = document.querySelectorAll(".hero");
const heroCurrent = document.querySelector(".hero-current");
const heroPage = document.querySelector(".hero-page");
const heroState = document.querySelector(".hero-state");
const newsDots = document.querySelectorAll(".dot");
const newsCards = document.querySelectorAll(".news-card");
const coupon = document.querySelector(".coupon");
const couponTitle = document.querySelector(".coupon-title");
const couponPlus = document.querySelector(".coupon-plus");
const storyTabs = document.querySelectorAll(".story-tab");
const storyDescs = document.querySelectorAll(".story-desc");
const noticeMore = document.querySelector(".notice-more");
const noticeList = document.querySelector(".notice-list");

// 목록 중 index번째에만 is-active를 붙입니다 (탭, 점, 카드 공통)
function activate(list, index) {
    list.forEach(function (item, i) {
        item.classList.toggle("is-active", i === index);
    });
}

// 마지막 다음은 처음으로, 처음 이전은 마지막으로 돌립니다
function loopIndex(index, length) {
    return (index + length) % length;
}
console.assert(loopIndex(3, 3) === 0 && loopIndex(-1, 3) === 2 && loopIndex(1, 3) === 1, "loopIndex 계산 오류");

/* 1. 메인 배너: 3초마다 자동 넘김, 스와이프, 멈춤 버튼 */
let heroIndex = 0;
let heroTimer = null;

function showHero(index) {
    heroIndex = loopIndex(index, heroSlides.length);
    heroTrack.style.transform = "translateX(" + heroIndex * -100 + "%)";
    heroCurrent.textContent = heroIndex + 1;
}

function playHero() {
    clearInterval(heroTimer);
    heroTimer = setInterval(function () {
        showHero(heroIndex + 1);
    }, 3000);
    heroState.textContent = "II";
    heroPage.setAttribute("aria-label", "배너 자동 넘김 멈춤");
}

function stopHero() {
    clearInterval(heroTimer);
    heroTimer = null;
    heroState.textContent = "▶";
    heroPage.setAttribute("aria-label", "배너 자동 넘김 재생");
}

heroPage.addEventListener("click", function () {
    if (heroTimer) {
        stopHero();
    } else {
        playHero();
    }
});

let touchStartX = 0;
heroSlider.addEventListener("touchstart", function (e) {
    touchStartX = e.touches[0].clientX;
});
heroSlider.addEventListener("touchend", function (e) {
    const distance = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) < 40) {
        return; // 짧은 터치는 스와이프로 보지 않습니다
    }
    showHero(distance < 0 ? heroIndex + 1 : heroIndex - 1);
    if (heroTimer) {
        playHero(); // 넘긴 직후 바로 또 넘어가지 않게 타이머를 다시 셉니다
    }
});

playHero();

/* 2. 쇼핑 소식: 점을 누르면 해당 소식, 4초마다 자동 전환 */
let newsIndex = 0;

function showNews(index) {
    newsIndex = loopIndex(index, newsCards.length);
    activate(newsCards, newsIndex);
    activate(newsDots, newsIndex);
}

newsDots.forEach(function (dot, i) {
    dot.addEventListener("click", function () {
        showNews(i);
    });
});

setInterval(function () {
    showNews(newsIndex + 1);
}, 4000);

/* 3. 쿠폰 배너: 누르면 발급 완료로 바뀝니다 */
coupon.addEventListener("click", function (e) {
    if (coupon.classList.contains("is-issued")) {
        return; // 발급 후에는 원래 링크로 이동합니다
    }
    e.preventDefault();
    coupon.classList.add("is-issued");
    couponTitle.textContent = "웰컴 쿠폰 발급 완료";
    couponPlus.textContent = "✓";
    alert("첫 구매 웰컴 쿠폰이 발급되었습니다.");
});

/* 4. 브랜드 스토리 탭: 누른 탭과 같은 순서의 설명을 보여 줍니다 */
storyTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
        activate(storyTabs, i);
        activate(storyDescs, i);
    });
});

/* 5. 공지사항 +: 숨긴 공지를 펼치고 접습니다 */
noticeMore.addEventListener("click", function () {
    const isOpen = noticeList.classList.toggle("is-open");
    noticeMore.textContent = isOpen ? "−" : "+";
    noticeMore.setAttribute("aria-expanded", isOpen);
});
