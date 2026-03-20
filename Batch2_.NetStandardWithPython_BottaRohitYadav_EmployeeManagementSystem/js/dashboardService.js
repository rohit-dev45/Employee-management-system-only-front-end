const dashboardService = (function(){
  function getSummary(){
    const list = employeeService.getAll();
    return {
      total: list.length,
      active: list.filter(e=>e.status==="Active").length,
      inactive: list.filter(e=>e.status==="Inactive").length,
      departments: new Set(list.map(e=>e.department)).size
    };
  }

  function getDepartmentBreakdown(){
    const list = employeeService.getAll();
    const map = {};
    list.forEach(e=>{
      map[e.department] = (map[e.department]||0)+1;
    });
    const total = list.length || 1;
    return Object.keys(map).map(k=>({
      department:k,
      count:map[k],
      percent: Math.round((map[k]/total)*100)
    }));
  }

  function getRecentEmployees(n){
    const list = employeeService.getAll().slice().sort((a,b)=>b.id-a.id);
    return list.slice(0,n);
  }

  return { getSummary, getDepartmentBreakdown, getRecentEmployees };
})();
