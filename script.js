const itemInput = document.getElementById("item-input");
const addButton = document.getElementById("add-btn");
const removeButton = document.getElementById("remove-btn");
const searchInput = document.getElementById("search-input");
const listElement = document.getElementById("shopping-list");
const message = document.getElementById("message"); 
//grabbing html elements for later use in the script

const shoppingList = [];

function addItem(item) {
    if (shoppingList.includes(item)) {
        return false;
    }
    shoppingList.push(item);
    return true;
}

//removes the last item
function removeLastItem() {
    return shoppingList.pop();
}

//logs every item to the console
function displayList() {
    console.log("Shopping List:");
    shoppingList.forEach((item, index) => {
        console.log(`${index + 1}. ${item}`);
    });
}

//returns the items that contain the search term (case-insensitive)
function filterItems(searchTerm) {
    const query = searchTerm.trim().toLowerCase();
    return shoppingList.filter(item => item.toLowerCase().includes(query));
}

//draws whatever item its given
function renderList(items) {
    listElement.innerHTML = "";
    items.forEach(item => {
        const li = document.createElement("li");
        li.className = "py-2";
        li.textContent = item;
        listElement.appendChild(li);
    });
}

//shows the item that matches the search box
function updateDisplay() {
    renderList(filterItems(searchInput.value));
}

//runs when add is clicked
function handleAddClick() {
    const item = itemInput.value.trim();
    if (item === "") {
        message.textContent = "Please enter an item.";
        return;
    }
    if (addItem(item)) {
        message.textContent = "";
        itemInput.value = "";
        updateDisplay();
        displayList();
    } else {
        message.textContent = "Item already exists in the list.";
    }
}

//runs when remove is clicked
function handleRemoveClick() {
    const removedItem = removeLastItem();
    if (removedItem) {
        message.textContent = "";
        updateDisplay();
        displayList();
    } else {
        message.textContent = "No items to remove.";
    }
}

//attaching event listeners to the buttons
addButton.addEventListener("click", handleAddClick);
removeButton.addEventListener("click", handleRemoveClick);
searchInput.addEventListener("input", updateDisplay);

//render
updateDisplay();
