function setupUserFilter() {
  const role = byId("role_filter");
  if (!role) return;
  const rows = all("main tbody tr");
  onSubmit(role.form, () => {
    rows.forEach((row) => {
      row.hidden = role.value !== "All roles" && row.cells[1].textContent !== role.value;
    });
  });
}

[setupUserFilter].forEach((setup) => setup());
