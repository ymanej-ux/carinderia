// Builds the menu from menu.json.
// The data (names, prices...) lives in menu.json; the layout lives in index.html + style.css.

function formatPrice(price) {
  return price === 0 ? "Libre!" : "₱" + price;
}

function createMenuItem(item) {
  const li = document.createElement("li");
  if (!item.available) li.classList.add("sold-out");

  const info = document.createElement("div");
  info.className = "dish";

  const name = document.createElement("span");
  name.className = "dish-name";
  name.textContent = item.name; // textContent: safe, never runs HTML from the data
  info.append(name);

  if (item.description) {
    const desc = document.createElement("span");
    desc.className = "dish-desc";
    desc.textContent = item.description;
    info.append(desc);
  }

  const price = document.createElement("span");
  price.className = "price";
  price.textContent = item.available ? formatPrice(item.price) : "Ubos na";

  li.append(info, price);
  return li;
}

async function loadMenu() {
  const lists = document.querySelectorAll(".menu-list[data-category]");

  try {
    const response = await fetch("menu.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const items = await response.json();

    lists.forEach((list) => {
      list.replaceChildren(); // remove the "Loading..." line
      items
        .filter((item) => item.category === list.dataset.category)
        .forEach((item) => list.append(createMenuItem(item)));
    });
  } catch (error) {
    console.error("Could not load menu.json:", error);
    lists.forEach((list) => {
      list.innerHTML = '<li class="menu-status">Sorry, the menu could not load. Please refresh the page or message us on Facebook.</li>';
    });
  }
}

loadMenu();
