function setupConfirmation() {
  const order = lastOrder();
  if (!path.endsWith("order-confirmation.html") || !order) return;
  const values = [order.id, "Bereket Laundry", order.date, order.status, order.clothes, money(order.clothesPrice), order.pickup, order.delivery, money(order.total)];
  all("main table td").slice(0, values.length).forEach((cell, index) => (cell.textContent = values[index]));
}

function setupMyOrders() {
  if (!path.endsWith("my-orders.html")) return;
  const body = document.querySelector("main tbody");
  data.orders
    .filter((order) => order.items && order.customer === currentUser()?.name)
    .forEach((order) => {
      const row = addRow(body, [order.id, "Bereket Laundry", order.date, order.status, money(order.total), "Just sent"]);
      body.prepend(row);
    });
}

function setupLaundrySearch() {
  const name = byId("search_name");
  if (!name) return;
  const cards = all("main section").slice(1);
  const count = document.querySelector("main > p small");
  const filter = () => {
    const text = name.value.trim().toLowerCase();
    const area = byId("search_area").value;
    const deliveryOnly = byId("delivery_only").checked;
    cards.forEach((card) => {
      const cells = card.querySelectorAll("td");
      const matches =
        card.querySelector("h3").textContent.toLowerCase().includes(text) &&
        (area === "All areas" || cells[0].textContent.startsWith(area)) &&
        (!deliveryOnly || cells[3].textContent.startsWith("Yes"));
      card.hidden = !matches;
    });
    count.textContent = "Showing " + cards.filter((card) => !card.hidden).length + " laundries.";
  };
  name.form.addEventListener("input", filter);
  onSubmit(name.form, filter);
}

[setupConfirmation, setupMyOrders, setupLaundrySearch].forEach((setup) => setup());
