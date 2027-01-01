function setupStaff() {
  const name = byId("staff_name");
  if (!name) return;
  onSubmit(name.form, (form) => {
    const username = byId("staff_username").value.trim();
    const password = byId("staff_password").value;
    if (data.users.some((user) => user.username === username)) {
      alert("This username is already taken.");
      return;
    }
    data.users.push({ role: "shop", username, password, name: name.value.trim() });
    saveData();
    const row = addRow(document.querySelector("main tbody"), [name.value.trim(), byId("staff_phone").value, username, "active", ""]);
    row.cells[4].append(makeLink("Deactivate"));
    form.reset();
  });
}

function setupPrices() {
  const name = byId("service_name");
  if (!name) return;
  const body = document.querySelector("main tbody");
  const pickup = byId("pickup_fee");
  const delivery = byId("delivery_fee");

  const render = () => {
    body.innerHTML = "";
    data.services.forEach((service) => {
      const row = addRow(body, [service.name, service.price, service.active ? "active" : "inactive", ""]);
      const edit = makeLink("Edit");
      const toggle = makeLink(service.active ? "Deactivate" : "Activate");
      edit.addEventListener("click", (event) => {
        event.preventDefault();
        name.value = service.name;
        byId("price").value = service.price;
        byId("service_status").value = service.active ? "Active" : "Inactive";
        name.focus();
      });
      toggle.addEventListener("click", (event) => {
        event.preventDefault();
        service.active = !service.active;
        saveData();
        render();
      });
      row.cells[3].append(edit, " | ", toggle);
    });
  };

  onSubmit(name.form, (form) => {
    const value = name.value.trim();
    const service = { name: value, price: Number(byId("price").value), active: byId("service_status").value === "Active" };
    const index = data.services.findIndex((item) => item.name.toLowerCase() === value.toLowerCase());
    if (index === -1) {
      data.services.push(service);
    } else {
      data.services[index] = service;
    }
    saveData();
    render();
    form.reset();
  });

  pickup.value = data.fees.pickup;
  delivery.value = data.fees.delivery;
  onSubmit(pickup.form, () => {
    data.fees = { pickup: Number(pickup.value), delivery: Number(delivery.value) };
    saveData();
    alert("Fees saved.");
  });

  render();
}

[setupStaff, setupPrices].forEach((setup) => setup());
