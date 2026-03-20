const validationService = (function(){

  function validateAuthForm(type, data){
    const errors = {};
    if(type==="login"){
      if(!data.username) errors.username="Required";
      if(!data.password) errors.password="Required";
    } else if(type==="signup"){
      if(!data.username) errors.username="Required";
      if(!data.password || data.password.length<6) errors.password="Min 6 characters";
      if(data.password !== data.confirmPassword) errors.confirmPassword="Passwords do not match";
      if(data.username === dataStore.admin.username) errors.username="Username already exists";
    }
    return errors;
  }

  function validateEmployeeForm(data){
    const errors = {};
    if(!data.firstName) errors.firstName="Required";
    if(!data.email || !data.email.includes("@")) errors.email="Invalid email";
    if(!data.phone || data.phone.length!==10) errors.phone="10 digits required";
    if(!data.salary || Number(data.salary)<=0) errors.salary="Invalid salary";

    const dup = employeeService.getAll().find(e => e.email===data.email && e.id!==data.id);
    if(dup) errors.email="Email already exists";

    return errors;
  }

  return { validateAuthForm, validateEmployeeForm };
})();
