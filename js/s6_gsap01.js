gsap.registerPlugin(ScrollTrigger);

/* 1. to */
const toTween = gsap.to(".to-box", {
    x: 200, // translateX(200px)
    rotation: 360,
    duration: 1, // 초 단위
    ease: "power2.out",
    paused: true, // 버튼을 누를 때까지 대기
});
document.querySelector(".to-play").addEventListener("click", () => toTween.restart());

/* 2. from */
const fromTween = gsap.from(".from-box", {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "back.out",
    paused: true,
    immediateRender: false, // from은 시작 상태를 바로 적용하므로, 실행 전에 상자가 사라지지 않게 합니다
});
document.querySelector(".from-play").addEventListener("click", () => fromTween.restart());

/* 3. stagger */
const staggerTween = gsap.from(".stagger-box", {
    y: 100,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15, // 요소마다 0.15초씩 늦게 시작
    paused: true,
    immediateRender: false,
});
document.querySelector(".stagger-play").addEventListener("click", () => staggerTween.restart());

/* 4. timeline */
const timeline = gsap.timeline({ paused: true, defaults: { duration: 0.8 } });
timeline
    .to(".timeline-box", { x: 200 })
    .to(".timeline-box", { rotation: 180, borderRadius: "50%" })
    .to(".timeline-box", { scale: 1.5, backgroundColor: "#e2572b" }, "-=0.4"); // 앞 동작이 끝나기 0.4초 전에 시작

document.querySelector(".timeline-play").addEventListener("click", () => timeline.play());
document.querySelector(".timeline-pause").addEventListener("click", () => timeline.pause());
document.querySelector(".timeline-reverse").addEventListener("click", () => timeline.reverse());
document.querySelector(".timeline-restart").addEventListener("click", () => timeline.restart());

/* 5. ScrollTrigger */
gsap.to(".scroll-box", {
    x: 200,
    rotation: 360,
    ease: "none", // 스크롤 양과 움직임을 일정하게 맞춥니다
    scrollTrigger: {
        trigger: ".scroll-demo",
        start: "top top", // 섹션 위쪽이 화면 위쪽에 닿을 때 시작
        end: "+=1000", // 1000px 스크롤하면 끝
        scrub: true, // 스크롤 위치와 연동
        pin: true, // 진행되는 동안 화면에 고정
        // markers: true, // 주석을 풀면 시작·끝 위치가 표시됩니다
    },
});
