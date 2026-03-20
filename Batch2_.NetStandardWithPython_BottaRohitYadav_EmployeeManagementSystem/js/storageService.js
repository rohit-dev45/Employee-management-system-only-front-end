const storageService = (function(){
  const KEY = "ems_data";

  function load(){
    const raw = localStorage.getItem(KEY);
    if(raw){
      try { const parsed = JSON.parse(raw); dataStore.employees = parsed.employees || dataStore.employees; dataStore.admin = parsed.admin || dataStore.admin; } catch(e){}
    } else {
      save();
    }
  }

  function save(){
    localStorage.setItem(KEY, JSON.stringify({ employees: dataStore.employees, admin: dataStore.admin }));
  }

  function getAll(){ return dataStore.employees; }
  function getById(id){ return getAll().find(e=>e.id==id); }

  function add(emp){ dataStore.employees.push(emp); save(); }
  function update(id, data){ const e=getById(id); if(e){ Object.assign(e,data); save(); } }
  function remove(id){ dataStore.employees = dataStore.employees.filter(e=>e.id!=id); save(); }

  function nextId(){
    const list=getAll();
    return list.length ? Math.max(...list.map(e=>e.id))+1 : 1;
  }

  return { load, save, getAll, getById, add, update, remove, nextId };
})();
