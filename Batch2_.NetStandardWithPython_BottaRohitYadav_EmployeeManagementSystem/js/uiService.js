const uiService = (function(){

  function showToast(message){
    $("#toastText").text(message);
    const toast = new bootstrap.Toast(document.getElementById("toastMsg"));
    toast.show();
  }

  function clearErrors(){
    $("small.text-danger").text("");
  }

  function showInlineErrors(errors){
    if(errors.firstName) $("#fnameErr").text(errors.firstName);
    if(errors.email) $("#emailErr").text(errors.email);
    if(errors.phone) $("#phoneErr").text(errors.phone);
    if(errors.salary) $("#salaryErr").text(errors.salary);

    if(errors.username) $("#loginUserErr, #signupUserErr").text(errors.username);
    if(errors.password) $("#loginPassErr, #signupPassErr").text(errors.password);
    if(errors.confirmPassword) $("#signupConfirmErr").text(errors.confirmPassword);
  }

  function renderEmployeeTable(list){
    let html="";
    if(!list.length){
      html = `<tr><td colspan="10" class="text-center">No employees found</td></tr>`;
      $("#tableBody").html(html);
      return;
    }
    list.forEach(e=>{
      const initials = (e.firstName[0]||"")+(e.lastName[0]||"");
      html+=`
      <tr>
        <td>${e.id}</td>
        <td><span class="avatar">${initials}</span></td>
        <td>${e.firstName} ${e.lastName}</td>
        <td>${e.email}</td>
        <td><span class="badge bg-primary">${e.department}</span></td>
        <td>${e.designation}</td>
        <td>₹${Number(e.salary).toLocaleString()}</td>
        <td>${e.joinDate}</td>
        <td><span class="badge ${e.status==='Active'?'bg-success':'bg-danger'}">${e.status}</span></td>
        <td>
          <button class="btn btn-sm btn-outline-primary viewBtn" data-id="${e.id}"><i class="bi bi-eye"></i></button>
          <button class="btn btn-sm btn-outline-warning editBtn" data-id="${e.id}"><i class="bi bi-pencil"></i></button>
          <button class="btn btn-sm btn-outline-danger deleteBtn" data-id="${e.id}"><i class="bi bi-trash"></i></button>
        </td>
      </tr>`;
    });
    $("#tableBody").html(html);
  }

  function renderDashboardCards(summary){
    $("#total").text(summary.total);
    $("#active").text(summary.active);
    $("#inactive").text(summary.inactive);
    $("#departments").text(summary.departments);
  }

  function renderDepartmentBreakdown(rows){
    let html="";
    rows.forEach(r=>{
      html+=`
      <div class="mb-2">
        <div class="d-flex justify-content-between">
          <span class="badge bg-secondary">${r.department}</span>
          <span>${r.count} (${r.percent}%)</span>
        </div>
        <div class="progress">
          <div class="progress-bar" role="progressbar" style="width:${r.percent}%"></div>
        </div>
      </div>`;
    });
    $("#deptBreakdown").html(html);
  }

  function renderRecentEmployees(list){
    let html="";
    list.forEach(e=>{
      html+=`
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <strong>${e.firstName} ${e.lastName}</strong>
          <div class="small text-muted">${e.designation}</div>
        </div>
        <span class="badge ${e.status==='Active'?'bg-success':'bg-danger'}">${e.status}</span>
      </li>`;
    });
    $("#recentList").html(html);
  }

  function populateForm(e){
    $("#fname").val(e.firstName);
    $("#lname").val(e.lastName);
    $("#email").val(e.email);
    $("#phone").val(e.phone);
    $("#dept").val(e.department);
    $("#designation").val(e.designation);
    $("#salary").val(e.salary);
    $("#joinDate").val(e.joinDate);
    $("#status").val(e.status);
    $("#editId").val(e.id);
  }

  function clearForm(){
    $("#fname,#lname,#email,#phone,#designation,#salary,#joinDate").val("");
    $("#dept").val("Engineering");
    $("#status").val("Active");
    $("#editId").val("");
    clearErrors();
  }

  function showModal(id){
    const m = new bootstrap.Modal(document.getElementById(id));
    m.show();
  }

  function hideModal(id){
    const el = document.getElementById(id);
    const m = bootstrap.Modal.getInstance(el);
    if(m) m.hide();
  }

  function renderView(e){
    $("#viewBody").html(`
      <p><strong>Name:</strong> ${e.firstName} ${e.lastName}</p>
      <p><strong>Email:</strong> ${e.email}</p>
      <p><strong>Phone:</strong> ${e.phone}</p>
      <p><strong>Department:</strong> ${e.department}</p>
      <p><strong>Designation:</strong> ${e.designation}</p>
      <p><strong>Salary:</strong> ₹${Number(e.salary).toLocaleString()}</p>
      <p><strong>Join Date:</strong> ${e.joinDate}</p>
      <p><strong>Status:</strong> ${e.status}</p>
    `);
  }

  return {
    showToast, clearErrors, showInlineErrors,
    renderEmployeeTable, renderDashboardCards, renderDepartmentBreakdown, renderRecentEmployees,
    populateForm, clearForm, showModal, hideModal, renderView
  };
})();
