window.tgApp = null;
(function(){
  var s = document.createElement("script");
  s.src = "https://telegram.org";
  s.onload = function() {
    if (window.Telegram && window.Telegram.WebApp) {
      window.tgApp = window.Telegram.WebApp;
      try { window.tgApp.ready(); window.tgApp.expand(); } catch (e) {}
    }
  };
  document.head.appendChild(s);
})();
