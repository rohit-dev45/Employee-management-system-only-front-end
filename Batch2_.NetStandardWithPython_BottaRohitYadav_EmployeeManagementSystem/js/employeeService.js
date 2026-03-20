const employeeService = (function(){
  function getAll(){ return storageService.getAll(); }
  function getById(id){ return storageService.getById(id); }

  function add(data){
    data.id = storageService.nextId();
    storageService.add(data);
  }
  function update(id,data){ storageService.update(id,data); }
  function remove(id){ storageService.remove(id); }

  function search(q){
    if(!q) return getAll().slice();
    q = q.toLowerCase();
    return getAll().filter(e =>
      (e.firstName+" "+e.lastName).toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q)
    );
  }

  function filterByDepartment(list,dept){
    if(!dept || dept==="All") return list;
    return list.filter(e=>e.department===dept);
  }

  function filterByStatus(list,status){
    if(!status || status==="All") return list;
    return list.filter(e=>e.status===status);
  }

  function applyFilters(q,dept,status){
    let list = search(q);
    list = filterByDepartment(list,dept);
    list = filterByStatus(list,status);
    return list;
  }

  function sortBy(list, field, dir){
    const copy = list.slice();
    return copy.sort((a,b)=>{
      let av=a[field], bv=b[field];
      if(field==="joinDate"){ av=new Date(av); bv=new Date(bv); }
      if(field==="lastName"){ av=a.lastName.toLowerCase(); bv=b.lastName.toLowerCase(); }
      if(av>bv) return dir==="asc"?1:-1;
      if(av<bv) return dir==="asc"?-1:1;
      return 0;
    });
  }

  return { getAll, getById, add, update, remove, search, filterByDepartment, filterByStatus, applyFilters, sortBy };
})();
