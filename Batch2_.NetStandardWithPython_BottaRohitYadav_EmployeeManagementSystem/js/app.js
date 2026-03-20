$(function(){

  storageService.load();

  function refreshDeptOptions(){
    const set = new Set(employeeService.getAll().map(e=>e.department));
    const sel = $("#deptFilter");
    const current = sel.val();
    sel.html(`<option>All</option>`);
    set.forEach(d=> sel.append(`<option>${d}</option>`));
    if(current) sel.val(current);
  }

  function renderAll(){
    const summary = dashboardService.getSummary();
    uiService.renderDashboardCards(summary);

    const breakdown = dashboardService.getDepartmentBreakdown();
    uiService.renderDepartmentBreakdown(breakdown);

    const recent = dashboardService.getRecentEmployees(5);
    uiService.renderRecentEmployees(recent);

    applyFilters();
    refreshDeptOptions();
  }

  function applyFilters(){
    const q = $("#search").val();
    const dept = $("#deptFilter").val();
    const status = $("input[name='statusFilter']:checked").val();
    let list = employeeService.applyFilters(q,dept,status);

    const sortVal = $("#sortSelect").val();
    if(sortVal){
      const [field,dir] = sortVal.split("_");
      if(field==="name"){
        list = employeeService.sortBy(list,"lastName",dir);
      } else if(field==="salary"){
        list = employeeService.sortBy(list,"salary",dir);
      } else if(field==="date"){
        list = employeeService.sortBy(list,"joinDate",dir);
      }
    }

    uiService.renderEmployeeTable(list);
  }

  // AUTH TABS
  $("#loginTabBtn").on("click", function(){
    $("#signupPanel").addClass("d-none");
    $("#loginPanel").removeClass("d-none");
    $("#signupTabBtn").removeClass("active");
    $(this).addClass("active");
  });
  $("#signupTabBtn").on("click", function(){
    $("#loginPanel").addClass("d-none");
    $("#signupPanel").removeClass("d-none");
    $("#loginTabBtn").removeClass("active");
    $(this).addClass("active");
  });

  // LOGIN
  $("#loginBtn").on("click", function(){
    uiService.clearErrors();
    const data = { username: $("#loginUser").val(), password: $("#loginPass").val() };
    const errs = validationService.validateAuthForm("login", data);
    if(Object.keys(errs).length){
      uiService.showInlineErrors(errs);
      return;
    }
    if(authService.login(data.username, data.password)){
      $("#authView").addClass("d-none");
      $("#appView").removeClass("d-none");
      uiService.showToast("Login successful");
      renderAll();
    } else {
      uiService.showToast("Invalid credentials");
    }
  });

  // SIGNUP
  $("#signupBtn").on("click", function(){
    uiService.clearErrors();
    const data = {
      username: $("#signupUser").val(),
      password: $("#signupPass").val(),
      confirmPassword: $("#signupConfirm").val()
    };
    const errs = validationService.validateAuthForm("signup", data);
    if(Object.keys(errs).length){
      uiService.showInlineErrors(errs);
      return;
    }
    authService.signup(data.username, data.password);
    uiService.showToast("Account created. Please login.");
    $("#loginTabBtn").click();
  });

  // LOGOUT
  $("#logoutBtn").on("click", function(){
    authService.logout();
    $("#appView").addClass("d-none");
    $("#authView").removeClass("d-none");
  });

  // OPEN ADD
  $("#addBtn").on("click", function(){
    uiService.clearForm();
    $("#modalTitle").text("Add Employee");
    uiService.showModal("empModal");
  });

  // SAVE (ADD/UPDATE)
  $("#saveBtn").on("click", function(){
    uiService.clearErrors();

    const emp = {
      id: $("#editId").val() ? Number($("#editId").val()) : undefined,
      firstName: $("#fname").val(),
      lastName: $("#lname").val(),
      email: $("#email").val(),
      phone: $("#phone").val(),
      department: $("#dept").val(),
      designation: $("#designation").val(),
      salary: Number($("#salary").val()),
      joinDate: $("#joinDate").val(),
      status: $("#status").val()
    };

    const errs = validationService.validateEmployeeForm(emp);
    if(Object.keys(errs).length){
      uiService.showInlineErrors(errs);
      return;
    }

    if(emp.id){
      employeeService.update(emp.id, emp);
      uiService.showToast("Employee updated");
    } else {
      employeeService.add(emp);
      uiService.showToast("Employee added");
    }

    uiService.hideModal("empModal");
    renderAll();
  });

  // TABLE ACTIONS (no inline JS)
  $(document).on("click",".viewBtn", function(){
    const id = Number($(this).data("id"));
    const e = employeeService.getById(id);
    uiService.renderView(e);
    uiService.showModal("viewModal");
  });

  $(document).on("click",".editBtn", function(){
    const id = Number($(this).data("id"));
    const e = employeeService.getById(id);
    uiService.populateForm(e);
    $("#modalTitle").text("Edit Employee");
    uiService.showModal("empModal");
  });

  let deleteId = null;
  $(document).on("click",".deleteBtn", function(){
    deleteId = Number($(this).data("id"));
    const e = employeeService.getById(deleteId);
    $("#deleteText").text(`Are you sure you want to delete ${e.firstName} ${e.lastName}?`);
    uiService.showModal("deleteModal");
  });

  $("#confirmDeleteBtn").on("click", function(){
    if(deleteId!=null){
      employeeService.remove(deleteId);
      uiService.hideModal("deleteModal");
      uiService.showToast("Employee deleted");
      renderAll();
      deleteId = null;
    }
  });

  // FILTERS
  $("#search").on("input", applyFilters);
  $("#deptFilter").on("change", applyFilters);
  $("input[name='statusFilter']").on("change", applyFilters);
  $("#sortSelect").on("change", applyFilters);

  // init
  renderAll();

});
