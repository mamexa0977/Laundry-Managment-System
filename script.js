const defaults = {
  users: [
    { role: "customer", username: "abebe", password: "1234", name: "Abebe Kebede" },
    { role: "shop", username: "hirut", password: "1234", name: "Hirut Alemayehu" },
    { role: "driver", username: "mulugeta", password: "1234", name: "Mulugeta Tesfaye" },
    { role: "owner", username: "bereket", password: "1234", name: "Bereket Tadesse" },
    { role: "admin", username: "admin", password: "admin123", name: "Admin" }
  ],
  services: [
    { name: "Shirt", price: 40, active: true },
    { name: "Trouser", price: 60, active: true },
    { name: "Dress", price: 80, active: true },
    { name: "Suit", price: 250, active: true },
    { name: "Blanket", price: 150, active: true },
    { name: "Towel", price: 50, active: false }
  ],
  fees: { pickup: 50, delivery: 100 },
  orders: [
    { id: "ORD-0001", customer: "Abebe Kebede", phone: "0911000001", clothes: "3 Shirt, 2 Trouser", total: 240, status: "received", ready: "2026-11-20", payment: "unpaid" },
    { id: "ORD-0002", customer: "Sara Tesfaye", phone: "0922000002", clothes: "1 Blanket, 2 Dress", total: 310, status: "washing", ready: "2026-11-19", payment: "unpaid" },
    { id: "ORD-0003", customer: "Dawit Alemu", phone: "0933000003", clothes: "5 Shirt", total: 200, status: "ready for collection", ready: "2026-11-18", payment: "unpaid" }
  ],
  nextOrder: 11
};

function loadData() {
  const saved = sessionStorage.getItem("laundryData");
  return saved ? JSON.parse(saved) : defaults;
}

const data = loadData();

function saveData() {
  sessionStorage.setItem("laundryData", JSON.stringify(data));
}

const byId = (id) => document.getElementById(id);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const today = () => new Date().toISOString().slice(0, 10);
const money = (amount) => "ETB " + amount;
const path = window.location.pathname;
const folder = path.split("/").slice(-2)[0];

function addRow(tbody, values) {
  const row = tbody.insertRow();
  values.forEach((value) => (row.insertCell().textContent = value));
  return row;
}

function makeLink(text) {
  const link = document.createElement("a");
  link.href = "#";
  link.textContent = text;
  return link;
}

function onSubmit(form, handler) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handler(form);
  });
}

function currentUser() {
  return JSON.parse(sessionStorage.getItem("currentUser"));
}

function lastOrder() {
  return data.orders.filter((order) => order.items).pop();
}

function protectPage() {
  const roles = ["owner", "shop", "driver", "admin"];
  const customerOnly = ["place-order.html", "my-orders.html"].some((page) => path.endsWith(page));
  const role = roles.includes(folder) ? folder : customerOnly ? "customer" : null;
  const user = currentUser();
  if (role && (!user || user.role !== role)) {
    window.location.href = "../login.html";
  }
}

function setupLogin() {
  const form = byId("login_form");
  if (!form) return;
  sessionStorage.removeItem("currentUser");
  const homes = {
    customer: "customer/laundries.html",
    shop: "shop/dashboard.html",
    driver: "driver/dashboard.html",
    owner: "owner/dashboard.html",
    admin: "admin/dashboard.html"
  };
  onSubmit(form, () => {
    const username = byId("username").value.trim();
    const password = byId("password").value;
    const user = data.users.find((item) => item.username === username && item.password === password);
    byId("login_error").hidden = Boolean(user);
    if (!user) return;
    sessionStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = homes[user.role];
  });
}

function setupRegister() {
  if (!path.includes("register-")) return;
  const form = document.querySelector("main form");
  const roles = { customer: ["customer", "", "full_name"], driver: ["driver", "driver_", "driver_name"], laundry: ["owner", "owner_", "owner_name"] };
  const type = Object.keys(roles).find((key) => path.includes("register-" + key));
  const [role, prefix, nameId] = roles[type];
  onSubmit(form, () => {
    const username = byId(prefix + "username").value.trim();
    const password = byId(prefix + "password").value;
    if (password.length < 4) {
      alert("Password must be at least 4 characters.");
      return;
    }
    if (data.users.some((user) => user.username === username)) {
      alert("This username is already taken.");
      return;
    }
    data.users.push({ role, username, password, name: byId(nameId).value.trim() });
    saveData();
    alert("Account created. You can now log in.");
    window.location.href = "login.html";
  });
}

function setupOrderForm() {
  const total = byId("order_total");
  if (!total) return;
  const form = total.closest("form");
  const isShop = folder === "shop";
  const fields = data.services.map((service) => ({ service, input: byId("qty_" + service.name.toLowerCase()) })).filter((field) => field.input);

  fields.forEach(({ service, input }) => {
    const row = input.closest("tr");
    row.cells[1].textContent = money(service.price);
    input.disabled = !service.active;
  });

  const getItems = () =>
    fields
      .map(({ service, input }) => ({ name: service.name, price: service.price, quantity: Number(input.value) }))
      .filter((item) => item.quantity > 0);

  const getFees = () => {
    if (isShop) return { pickup: 0, delivery: 0 };
    return {
      pickup: byId("in_pickup").checked ? data.fees.pickup : 0,
      delivery: byId("out_deliver").checked ? data.fees.delivery : 0
    };
  };

  const getClothesPrice = () => getItems().reduce((sum, item) => sum + item.price * item.quantity, 0);

  const update = () => {
    const fees = getFees();
    total.textContent = money(getClothesPrice() + fees.pickup + fees.delivery);
  };

  form.addEventListener("input", update);
  form.addEventListener("reset", () => setTimeout(update));
  update();

  onSubmit(form, () => {
    const items = getItems();
    const fees = getFees();
    const needsAddress = isShop ? byId("delivery_requested").checked : fees.pickup + fees.delivery > 0;
    const address = byId(isShop ? "delivery_address" : "address").value.trim();
    if (items.length === 0) {
      alert("Add at least one item.");
      return;
    }
    if (needsAddress && !address) {
      alert("Please enter the address.");
      return;
    }
    if (!isShop && fees.pickup && byId("pickup_date").value < today()) {
      alert("Choose a pickup date from today onwards.");
      return;
    }
    const clothesPrice = getClothesPrice();
    const order = {
      id: "ORD-" + String(data.nextOrder).padStart(4, "0"),
      date: today(),
      customer: isShop ? byId("customer_name").value.trim() : currentUser().name,
      phone: byId("phone").value,
      clothes: items.map((item) => item.quantity + " " + item.name).join(", "),
      items,
      clothesPrice,
      total: clothesPrice + fees.pickup + fees.delivery,
      status: isShop ? "received" : "pending",
      ready: isShop ? byId("estimated_ready_date").value || "-" : "-",
      delivery: needsAddress && (isShop || fees.delivery) ? "Yes - " + address : "No",
      pickup: fees.pickup ? "Driver picks up from: " + address : "You bring the clothes",
      payment: "unpaid"
    };
    data.orders.push(order);
    data.nextOrder++;
    saveData();
    window.location.href = form.getAttribute("action");
  });
}

function setupActions() {
  const results = { Approve: "Approved", Reject: "Rejected", Accept: "Accepted", "Accept job": "Accepted" };
  const toggles = { Suspend: ["Activate", "suspended"], Deactivate: ["Activate", "inactive"], Activate: ["Deactivate", "active"] };
  document.addEventListener("click", (event) => {
    const link = event.target.closest("td a");
    if (!link || byId("service_name")) return;
    const text = link.textContent;
    if (!results[text] && !toggles[text]) return;
    event.preventDefault();
    if (!confirm(text + " - are you sure?")) return;
    const cell = link.parentElement;
    if (results[text]) {
      cell.textContent = results[text];
      return;
    }
    const [nextText, state] = toggles[text];
    cell.previousElementSibling.textContent = state;
    link.textContent = nextText;
  });
}

[protectPage, setupLogin, setupRegister, setupOrderForm, setupActions].forEach((setup) => setup());
