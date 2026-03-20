test("login success", ()=>{
  expect(authService.login("admin","admin123")).toBe(true);
});

test("login fail", ()=>{
  expect(authService.login("admin","wrong")).toBe(false);
});

test("logout clears session", ()=>{
  authService.login("admin","admin123");
  authService.logout();
  expect(authService.isLoggedIn()).toBe(false);
});
