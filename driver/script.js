function setupJobFilter() {
  const type = byId("job_type");
  if (!type) return;
  const rows = all("main tbody tr");
  onSubmit(type.form, () => {
    const area = byId("job_area").value;
    rows.forEach((row) => {
      const matchesType = type.value === "All types" || row.cells[1].textContent === type.value;
      const matchesArea = area === "All areas" || row.cells[2].textContent.includes(area);
      row.hidden = !(matchesType && matchesArea);
    });
  });
}

[setupJobFilter].forEach((setup) => setup());
