test("summary totals", ()=>{
  const s = dashboardService.getSummary();
  expect(s.total).toBeGreaterThan(0);
  expect(s.total).toBe(s.active + s.inactive);
});

test("department breakdown has items", ()=>{
  const rows = dashboardService.getDepartmentBreakdown();
  expect(rows.length).toBeGreaterThan(0);
});

test("recent returns 5 or less", ()=>{
  const rows = dashboardService.getRecentEmployees(5);
  expect(rows.length).toBeLessThanOrEqual(5);
});
