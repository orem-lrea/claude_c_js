console.log("s3_document02 로드 완료");

// 1. id 선택자: getElementById (요소 1개 반환)
const title = document.getElementById("title");
console.log("getElementById:", title);

// 2. class 선택자: getElementsByClassName (HTMLCollection 반환)
const descList = document.getElementsByClassName("desc");
console.log("getElementsByClassName:", descList);

// 3. 태그 선택자: getElementsByTagName (HTMLCollection 반환)
const liList = document.getElementsByTagName("li");
console.log("getElementsByTagName:", liList);

// 4. name 속성 선택자: getElementsByName (NodeList 반환)
const inputList = document.getElementsByName("username");
console.log("getElementsByName:", inputList);

// 5. querySelector: CSS 선택자로 첫 번째 요소 1개 반환
const firstItem = document.querySelector("#menu .item");
console.log("querySelector:", firstItem);

// 6. querySelectorAll: CSS 선택자로 조건에 맞는 모든 요소 반환 (NodeList)
const allItems = document.querySelectorAll("#menu > li");
console.log("querySelectorAll:", allItems);

// 화면에 결과 출력
const result = document.getElementById("result");
result.textContent =
    "title 텍스트: " + title.textContent + "\n" +
    "desc 개수: " + descList.length + "\n" +
    "li 개수(getElementsByTagName): " + liList.length + "\n" +
    "input 개수(getElementsByName): " + inputList.length + "\n" +
    "첫 번째 항목(querySelector): " + firstItem.textContent + "\n" +
    "전체 항목 개수(querySelectorAll): " + allItems.length;

// 버튼 클릭 시 선택한 요소 내용 변경 (이벤트 + DOM 조작 예시)
const button = document.querySelector("#button");
button.addEventListener("click", () => {
    title.textContent = "제목이 변경되었습니다";
    console.log("버튼 클릭 - title 변경 완료");
});
