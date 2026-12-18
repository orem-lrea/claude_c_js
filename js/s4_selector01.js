// CSS 선택자로만 DOM 요소를 선택합니다.
const sendBtn = document.querySelector(".send-btn");
const foodItems = document.querySelectorAll(".food-item");

// console.log("sendBtn", sendBtn)
// sendBtn["innerText"]
// console.log(sendBtn.innerText)

console.log(foodItems[0]["innerText"])
foodItems[0]["innerText"] = "된장찌개"

// 1번째 방법(html을 변경하기)
console.log(foodItems[3].className)
foodItems[3].className = "food-item red"

// 2번째 방법(css을 변경하기)
console.log(foodItems[3])
foodItems[3].style.color = "purple"

// 2번째 방법(css을 변경하기)으로 비빔밥(2번째 li)만 변경
console.log(foodItems[1])
foodItems[1].style.color = "orange"
foodItems[1].style.fontSize = "20px"



