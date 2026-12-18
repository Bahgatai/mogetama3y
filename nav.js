(function(){
  var KEY='sb-vdfjwqpupnvplnszenfn-auth-token';
  function signedIn(){ try{ var s=JSON.parse(localStorage.getItem(KEY)||'null'); if(s&&s.currentSession) s=s.currentSession; return !!(s&&s.access_token); }catch(e){ return false; } }
  function add(){
    if(!signedIn() || location.pathname.indexOf('requests.html')>-1 || document.getElementById('mtm-req-link')) return;
    var a=document.createElement('a');
    a.id='mtm-req-link';
    a.href='/mogetama3y/requests.html';
    a.textContent='🔧 طلبات الصيانة';
    a.style.cssText='position:fixed;bottom:16px;left:16px;z-index:9999;background:#174d41;color:#fff;font-family:inherit;font-size:13px;font-weight:700;text-decoration:none;padding:10px 14px;border-radius:24px;box-shadow:0 6px 18px rgba(23,77,65,.28)';
    document.body.appendChild(a);
  }
  add();
  setInterval(add, 4000);
})();
