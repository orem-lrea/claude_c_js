// 상단 GNB 메뉴 목록
const gnbMenus = ["가입/개통", "요금제", "혜택", "결합", "고객지원"];

// 우측 퀵 메뉴 목록 (이름과 아이콘 이미지 경로)
const quickMenus = [
    { name: "갤럭시 자급제", img: "https://www.wooriwonmobile.com/bizfile/mvo/MW/ADM/FILE/IMAGE/screen/quickBtn/7e7ab696-b039-4c9e-8017-427e91dd8e3c.png" },
    { name: "데이터쉐어링", img: "https://www.wooriwonmobile.com/bizfile/mvo/MW/ADM/FILE/IMAGE/screen/quickBtn/f9010f93-7976-4798-bfda-e6bebd169982.png" },
    { name: "WON셀럽", img: "https://www.wooriwonmobile.com/bizfile/mvo/MW/ADM/FILE/IMAGE/screen/quickBtn/ebb84fff-0b50-42f4-9b1d-c4ce5aed5bb6.png" },
    { name: "가입신청", img: "https://www.wooriwonmobile.com/bizfile/mvo/MW/ADM/FILE/IMAGE/screen/quickBtn/e0cf4e0e-de18-42cb-859d-2766278468dc.png" },
    { name: "셀프개통", img: "https://www.wooriwonmobile.com/bizfile/mvo/MW/ADM/FILE/IMAGE/screen/quickBtn/1d7b9ba2-1e4d-4cf4-9f0f-44037b96255a.png" },
    { name: "멤버십 혜택", img: "https://www.wooriwonmobile.com/bizfile/mvo/MW/ADM/FILE/IMAGE/screen/quickBtn/3c335185-8b8e-4ebd-8176-70ccd529dc98.png" }
];

// 좌측 탭 목록
const tabMenus = ["청년 0원 요금제👀", "데이터 쉐어링✌️", "통신의 VIP 클럽✨", "데이터업! 멤버십업!💖"];

// CSS 선택자로 각 영역의 컨테이너를 선택합니다.
const gnbList = document.querySelector(".gnb-list");
const quickMenu = document.querySelector(".quick-menu");
const tabList = document.querySelector(".tab-list");

// GNB 메뉴 생성
gnbMenus.forEach((menu) => {
    const item = document.createElement("li");
    const link = document.createElement("a");

    link.href = "#";
    link.className = "gnb-link";
    link.textContent = menu;

    item.appendChild(link);
    gnbList.appendChild(item);
});

// 퀵 메뉴 생성: 아이콘 이미지 + 이름
quickMenus.forEach((menu) => {
    const item = document.createElement("li");
    const icon = document.createElement("span");
    const image = document.createElement("img");
    const name = document.createElement("span");

    item.className = "quick-item";
    icon.className = "quick-icon";
    image.src = menu.img;
    image.alt = menu.name;
    name.className = "quick-name";
    name.textContent = menu.name;

    icon.appendChild(image);
    item.appendChild(icon);
    item.appendChild(name);
    quickMenu.appendChild(item);
});

// 탭 메뉴 생성: 첫 번째 탭을 활성 상태로 표시
tabMenus.forEach((menu, index) => {
    const item = document.createElement("li");

    item.className = "tab-item";
    item.textContent = menu;

    if (index === 0) {
        item.classList.add("is-active");
    }

    tabList.appendChild(item);
});

// 탭 클릭 시 활성 탭 변경 (이벤트 위임)
tabList.addEventListener("click", (event) => {
    const clickedTab = event.target.closest(".tab-item");

    if (!clickedTab) {
        return;
    }

    tabList.querySelectorAll(".tab-item").forEach((tab) => {
        tab.classList.remove("is-active");
    });

    clickedTab.classList.add("is-active");

    // 클릭한 탭의 순서에 맞는 요금제 목록을 그립니다.
    const tabIndex = Array.from(tabList.querySelectorAll(".tab-item")).indexOf(clickedTab);
    renderPlans(tabIndex);
});

// 검색 토글 레이어: 아이콘 클릭 시 열고 닫기
const searchIcon = document.querySelector(".search");
const searchLayer = document.querySelector(".search-layer");
const searchDim = document.querySelector(".search-dim");
const searchClose = document.querySelector(".search-close");

searchIcon.addEventListener("click", () => {
    searchLayer.classList.toggle("is-open");
});

// 배경 영역 또는 닫기 버튼 클릭 시 닫기
searchDim.addEventListener("click", () => {
    searchLayer.classList.remove("is-open");
});

searchClose.addEventListener("click", () => {
    searchLayer.classList.remove("is-open");
});

// 챗봇 아이콘 클릭 시 팝업 열고 닫기
const chatButton = document.querySelector(".chatbot-float");
const chatPopup = document.querySelector(".chat-popup");
const chatClose = document.querySelector(".chat-close");

chatButton.addEventListener("click", () => {
    chatPopup.classList.toggle("is-open");
});

chatClose.addEventListener("click", () => {
    chatPopup.classList.remove("is-open");
});

// 탭별 요금제 더미 데이터 (탭 순서와 동일)
const planData = [
    [
        {
            badges: [{ type: "pink", text: "매월 5천원 쿠폰 + 이벤트 응모 꿀머니" }],
            name: "우리WON 청년드림 71GB+",
            data: "11GB+일2GB+3Mbps",
            plus: "+20GB",
            meta: "LTE · 통화 기본제공 · 문자 기본제공",
            note: "최종 혜택가(6개월)",
            price: "0원"
        },
        {
            badges: [{ type: "pink", text: "매월 5천원 쿠폰 + 이벤트 응모 꿀머니" }],
            name: "우리WON 청년드림 15GB+",
            data: "15GB+1Mbps",
            plus: "+10GB",
            meta: "LTE · 통화 기본제공 · 문자 기본제공",
            note: "최종 혜택가(6개월)",
            price: "0원"
        },
        {
            badges: [
                { type: "orange", text: "MZ전용" },
                { type: "gray", text: "이벤트 응모 꿀머니 제공" }
            ],
            name: "우리WON 청년드림 5GB+",
            data: "5GB+1Mbps",
            meta: "LTE · 통화 기본제공 · 문자 기본제공",
            note: "최종 혜택가(6개월)",
            price: "0원"
        },
        {
            badges: [
                { type: "blue", text: "우리ONLY" },
                { type: "green", text: "추천" }
            ],
            name: "우리WON LTE 데이터쉐어링",
            data: "데이터 쉐어링",
            meta: "LTE · 통화 미제공 · 문자 미제공",
            oldPrice: "0원",
            price: "0원"
        },
        {
            badges: [
                { type: "purple", text: "멤버십 매월 5천원 쿠폰" },
                { type: "teal", text: "Npay 3만원" }
            ],
            name: "우리WON LTE 500MB/50분",
            data: "500MB",
            meta: "LTE · 통화 50분 · 문자 50건",
            oldPrice: "2,100원",
            price: "1,000원"
        }
    ],
    [
        {
            badges: [{ type: "blue", text: "더미 배지" }],
            name: "더미 데이터쉐어링 요금제 A",
            data: "20GB+1Mbps",
            meta: "LTE · 통화 기본제공 · 문자 기본제공",
            price: "19,900원"
        },
        {
            badges: [{ type: "green", text: "추천" }],
            name: "더미 데이터쉐어링 요금제 B",
            data: "50GB+3Mbps",
            plus: "+10GB",
            meta: "LTE · 통화 기본제공 · 문자 기본제공",
            price: "29,900원"
        },
        {
            badges: [],
            name: "더미 데이터쉐어링 요금제 C",
            data: "100GB+5Mbps",
            meta: "LTE · 통화 기본제공 · 문자 기본제공",
            price: "39,900원"
        }
    ],
    [
        {
            badges: [{ type: "purple", text: "VIP 전용" }],
            name: "더미 VIP 클럽 요금제 A",
            data: "30GB+5Mbps",
            meta: "5G · 통화 기본제공 · 문자 기본제공",
            note: "최종 혜택가(6개월)",
            price: "0원"
        },
        {
            badges: [],
            name: "더미 VIP 클럽 요금제 B",
            data: "60GB+5Mbps",
            meta: "5G · 통화 기본제공 · 문자 기본제공",
            oldPrice: "35,000원",
            price: "25,000원"
        },
        {
            badges: [{ type: "orange", text: "한정" }],
            name: "더미 VIP 클럽 요금제 C",
            data: "무제한 5Mbps",
            meta: "5G · 통화 기본제공 · 문자 기본제공",
            price: "45,000원"
        }
    ],
    [
        {
            badges: [{ type: "teal", text: "Npay 3만원" }],
            name: "더미 멤버십 요금제 A",
            data: "10GB+1Mbps",
            meta: "LTE · 통화 50분 · 문자 50건",
            oldPrice: "15,000원",
            price: "9,900원"
        },
        {
            badges: [{ type: "pink", text: "매월 5천원 쿠폰" }],
            name: "더미 멤버십 요금제 B",
            data: "25GB+1Mbps",
            meta: "LTE · 통화 기본제공 · 문자 기본제공",
            note: "최종 혜택가(6개월)",
            price: "0원"
        },
        {
            badges: [],
            name: "더미 멤버십 요금제 C",
            data: "45GB+1Mbps",
            meta: "LTE · 통화 기본제공 · 문자 기본제공",
            price: "17,900원"
        }
    ]
];

// 요금제 한 줄(li)을 만듭니다.
function createPlanItem(plan) {
    const item = document.createElement("li");
    const info = document.createElement("div");
    const badges = document.createElement("div");
    const name = document.createElement("p");
    const data = document.createElement("p");
    const dataText = document.createElement("strong");
    const meta = document.createElement("p");
    const price = document.createElement("p");

    item.className = "plan-item";
    info.className = "plan-info";
    badges.className = "plan-badges";
    name.className = "plan-name";
    data.className = "plan-data";
    meta.className = "plan-meta";
    price.className = "plan-price";

    plan.badges.forEach((badge) => {
        const badgeItem = document.createElement("span");

        badgeItem.className = "badge badge-" + badge.type;
        badgeItem.textContent = badge.text;
        badges.appendChild(badgeItem);
    });

    name.textContent = plan.name;
    dataText.textContent = plan.data;
    data.appendChild(dataText);

    if (plan.plus) {
        const plusBadge = document.createElement("span");

        plusBadge.className = "plus-badge";
        plusBadge.textContent = plan.plus;
        data.appendChild(plusBadge);
    }

    meta.textContent = plan.meta;

    if (plan.oldPrice) {
        const oldPrice = document.createElement("s");

        oldPrice.textContent = plan.oldPrice;
        price.appendChild(oldPrice);
        price.appendChild(document.createTextNode(" 월 "));
    } else if (plan.note) {
        price.appendChild(document.createTextNode(plan.note + " 월 "));
    }

    const priceValue = document.createElement("strong");

    priceValue.textContent = plan.price;
    price.appendChild(priceValue);

    info.appendChild(badges);
    info.appendChild(name);
    info.appendChild(data);
    info.appendChild(meta);
    item.appendChild(info);
    item.appendChild(price);

    return item;
}

// 선택한 탭의 요금제 목록을 화면에 그립니다.
function renderPlans(tabIndex) {
    const planList = document.querySelector(".plan-list");
    const plans = planData[tabIndex] || [];

    planList.replaceChildren();

    plans.forEach((plan) => {
        planList.appendChild(createPlanItem(plan));
    });
}

// 첫 번째 탭의 요금제를 기본으로 표시합니다.
renderPlans(0);

// 탭 화살표 클릭 시 다음 탭 선택 (마지막 탭이면 처음 탭으로 이동)
const tabNextButton = document.querySelector(".tab-next");

tabNextButton.addEventListener("click", () => {
    const activeTab = tabList.querySelector(".tab-item.is-active");
    const nextTab = activeTab.nextElementSibling || tabList.querySelector(".tab-item");

    // 탭 클릭과 같은 처리를 하도록 다음 탭을 클릭합니다.
    nextTab.click();
    nextTab.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
});

// TOP 버튼 클릭 시 맨 위로 이동
const scrollTopButton = document.querySelector(".scroll-top");

scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// 메인 배너: Swiper (무한 루프, 자동재생, 분수형 페이지네이션, 좌우 버튼)
const bannerSwiper = new Swiper(".banner-swiper", {
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },
    pagination: {
        el: ".banner-count",
        type: "fraction"
    },
    navigation: {
        nextEl: ".banner-next",
        prevEl: ".banner-prev",
        addIcons: false
    }
});

// 일시정지 버튼: 자동재생 멈춤/재개
const bannerPause = document.querySelector(".banner-pause");

bannerPause.addEventListener("click", () => {
    if (bannerSwiper.autoplay.running) {
        bannerSwiper.autoplay.stop();
        bannerPause.classList.add("is-paused");
    } else {
        bannerSwiper.autoplay.start();
        bannerPause.classList.remove("is-paused");
    }
});

// 고객 후기: Swiper (좌우 버튼, 점 페이지네이션)
const reviewSwiper = new Swiper(".review-swiper", {
    slidesPerView: 1.1,
    spaceBetween: 20,
    navigation: {
        nextEl: ".review-next",
        prevEl: ".review-prev",
        addIcons: false
    },
    pagination: {
        el: ".review-dots",
        clickable: true,
        bulletClass: "dot",
        bulletActiveClass: "is-active"
    }
});
