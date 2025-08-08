let groceryList = JSON.parse(localStorage.getItem("groceryList")) || [];
let editIndex = -1;

const form = document.getElementById("grocery-form");
const listEl = document.getElementById("grocery-list");
const totalEl = document.getElementById("total-price");
const categoryFilter = document.getElementById("category-filter");
const searchFilter = document.getElementById("search-filter");
const darkModeBtn = document.getElementById("dark-mode-toggle");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("item-name").value.trim();
  const qty = document.getElementById("item-qty").value.trim();
  const category = document.getElementById("item-category").value.trim();
  const price = document.getElementById("item-price").value.trim();

  if (!name) return;

  if (editIndex === -1) {
    groceryList.push({ name, qty, category, price, bought: false });
  } else {
    groceryList[editIndex] = { ...groceryList[editIndex], name, qty, category, price };
    editIndex = -1;
    form.querySelector("button[type='submit']").textContent = "Add Item";
  }

  form.reset();
  renderList();
});

categoryFilter.addEventListener("change", renderList);
searchFilter.addEventListener("input", renderList);

function renderList() {
  listEl.innerHTML = "";
  let total = 0;

  const selectedCategory = categoryFilter.value.toLowerCase();
  const searchTerm = searchFilter.value.trim().toLowerCase();

  const allCategories = [...new Set(groceryList.map(i => i.category).filter(Boolean))];
  categoryFilter.innerHTML = '<option value="">All Categories</option>';
  allCategories.forEach(cat => {
    categoryFilter.innerHTML += `<option value="${cat.toLowerCase()}">${cat}</option>`;
  });

  groceryList.forEach((item, index) => {
    const itemName = item.name.toLowerCase();
    const itemCategory = (item.category || "").toLowerCase();

    if ((selectedCategory && itemCategory !== selectedCategory) ||
        (searchTerm && !itemName.includes(searchTerm))) {
      return;
    }

    const li = document.createElement("li");
    li.className = item.bought ? "done" : "";

    li.innerHTML = `
      <span>
        ${item.name} (${item.qty}) - ${item.category || "General"} - ₹${item.price || 0}
      </span>
      <span>
        <button onclick="toggleBought(${index})">✅</button>
        <button onclick="editItem(${index})">✏️</button>
        <button onclick="deleteItem(${index})">🗑️</button>
      </span>
    `;

    listEl.appendChild(li);
    if (!item.bought && item.price) total += parseFloat(item.price);
  });

  totalEl.innerText = `Estimated Total: ₹${total.toFixed(2)}`;
  localStorage.setItem("groceryList", JSON.stringify(groceryList));
}

function toggleBought(index) {
  groceryList[index].bought = !groceryList[index].bought;
  renderList();
}

function deleteItem(index) {
  groceryList.splice(index, 1);
  renderList();
}

function editItem(index) {
  const item = groceryList[index];
  document.getElementById("item-name").value = item.name;
  document.getElementById("item-qty").value = item.qty;
  document.getElementById("item-category").value = item.category;
  document.getElementById("item-price").value = item.price;

  editIndex = index;
  form.querySelector("button[type='submit']").textContent = "Update Item";
}

function exportCSV() {
  const rows = [["Item", "Qty", "Category", "Price", "Bought"]];
  groceryList.forEach(item => {
    rows.push([item.name, item.qty, item.category, item.price, item.bought ? "Yes" : "No"]);
  });
  const csvContent = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "grocery-list.csv");
  link.click();
}

function exportPDF() {
  const printable = groceryList.map(item =>
    `${item.name} (${item.qty}) - ${item.category || "General"} - ₹${item.price || 0} - ${item.bought ? "✅" : "❌"}`
  ).join("\n");

  const newWindow = window.open("", "_blank");
  newWindow.document.write(`<pre>${printable}</pre>`);
  newWindow.document.close();
  newWindow.print();
}

// Dark mode handling
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-mode");
  darkModeBtn.textContent = "☀️ Light Mode";
}

darkModeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  darkModeBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("darkMode", isDark);
});

renderList();
