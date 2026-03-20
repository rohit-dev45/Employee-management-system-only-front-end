let currentUser = null;

const authService = (function(){
  function signup(u,p){
    dataStore.admin = { username:u, password:p };
    storageService.save();
  }
  function login(u,p){
    if(dataStore.admin.username===u && dataStore.admin.password===p){
      currentUser = u;
      return true;
    }
    return false;
  }
  function logout(){ currentUser=null; }
  function isLoggedIn(){ return currentUser!=null; }
  function getCurrentUser(){ return currentUser; }
  return { signup, login, logout, isLoggedIn, getCurrentUser };
})();
