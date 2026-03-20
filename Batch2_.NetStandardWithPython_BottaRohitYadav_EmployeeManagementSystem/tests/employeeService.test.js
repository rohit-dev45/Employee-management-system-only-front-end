// Basic unit tests (run with Jest)

test("add increases count", ()=>{
  const before = employeeService.getAll().length;
  employeeService.add({firstName:"T",lastName:"U",email:"t.u@test.com",phone:"9999999999",department:"HR",designation:"HR",salary:500000,joinDate:"2023-01-01",status:"Active"});
  const after = employeeService.getAll().length;
  expect(after).toBe(before+1);
});

test("remove decreases count", ()=>{
  const list = employeeService.getAll();
  const id = list[list.length-1].id;
  const before = list.length;
  employeeService.remove(id);
  const after = employeeService.getAll().length;
  expect(after).toBe(before-1);
});

test("search finds by email", ()=>{
  const res = employeeService.search("priya.prabhu@hexacore.com");
  expect(res.length).toBeGreaterThan(0);
});
