const draggable_list = document.getElementById("draggable-list");
const check = document.getElementById("check");
const richestPeople = [
  "Hamza Imran",
  "Jeff Bezos",
  "Elon Musk",
  "Bernard Arnault",
  "Bill Gates",
  "Mark Zuckerberg",
  "Warren Buffett",
  "Larry Ellison",
  "Sergey Brin",
  "Mukesh Ambani",
];
const colors = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#FFA07A",
  "#98D8C8",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E2",
  "#F8B88B",
  "#A9DFBF",
];
const listItems = [];
let dragStartIndex;
createList();
function createList() {
  [...richestPeople]
    .map((a) => ({ value: a, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map((a) => a.value)
    .forEach((person, index) => {
      const listItem = document.createElement("li");
      const originalIndex = richestPeople.indexOf(person);
      const originalNumber = originalIndex + 1;

      listItem.setAttribute("data-index", index);
      listItem.setAttribute("data-original-index", originalIndex);
      listItem.setAttribute("data-original-number", originalNumber);
      listItem.style.backgroundColor = colors[originalIndex];
      listItem.innerHTML = `
        <span class="number">${originalNumber}</span>
        <div class="draggable"  draggable="true">
        <p class="person-name">${person}</p>
        <i class="fa-solid fa-grip-lines"></i>
        </div>
        `;
      listItems.push(listItem);
      draggable_list.appendChild(listItem);
    });
  addEventListener();
}
function dragStart() {
  // console.log("Event: ", "dragstart");
  dragStartIndex = +this.closest("li").getAttribute("data-index");
  console.log(typeof dragStartIndex);
}
function dragEnter() {
  // console.log("Event: ", "dragenter");
  this.classList.add("over");
}
function dragLeave() {
  // console.log("Event: ", "dragleave");
  this.classList.remove("over");
}
function dragOver(e) {
  // console.log("Event: ", "dragover");
  e.preventDefault();
}
function dragDrop() {
  // console.log("Event: ", "drop");
  const dragEndIndex = +this.getAttribute("data-index");
  if (dragStartIndex !== dragEndIndex) {
    const item = listItems.splice(dragStartIndex, 1)[0];
    listItems.splice(dragEndIndex, 0, item);
    // Update DOM
    draggable_list.innerHTML = "";
    listItems.forEach((li, index) => {
      li.setAttribute("data-index", index);
      const originalIndex = +li.getAttribute("data-original-index");
      const originalNumber = +li.getAttribute("data-original-number");
      li.style.backgroundColor = colors[originalIndex];
      li.querySelector(".number").textContent = originalNumber;
      draggable_list.appendChild(li);
    });
    addEventListener();
  }
  this.classList.remove("over");
}
function swapItems(fromIndex, toIndex) {
  // console.log(123);
  const itemOne = listItems[fromIndex].querySelector(".draggable");
  const itemTwo = listItems[toIndex].querySelector(".draggable");
  // console.log(itemOne, itemTwo);
  listItems[fromIndex].appendChild(itemTwo);
  listItems[toIndex].appendChild(itemOne);
}
function checkOrder() {
  const items = document.querySelectorAll("#draggable-list li");
  items.forEach((item, index) => {
    const personName = item.querySelector(".person-name").textContent.trim();
    if (personName === richestPeople[index]) {
      item.classList.add("right");
      item.classList.remove("wrong");
    } else {
      item.classList.add("wrong");
      item.classList.remove("right");
    }
  });
}
function addEventListener() {
  const draggables = document.querySelectorAll(".draggable");
  const dragListItems = document.querySelectorAll(".draggable-list li");
  draggables.forEach((draggable) => {
    draggable.addEventListener("dragstart", dragStart);
  });
  dragListItems.forEach((item) => {
    item.addEventListener("dragover", dragOver);
    item.addEventListener("drop", dragDrop);
    item.addEventListener("dragenter", dragEnter);
    item.addEventListener("dragleave", dragLeave);
  });
  check.addEventListener("click", checkOrder);
}
