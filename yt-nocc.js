/* 유튜브 임베드 자막 끄기 — 영상에 자막이 이미 들어 있어 플레이어 자막(CC)은 표시하지 않음 */
(function () {
  function setup(f) {
    var last = -2;
    function send(fn, args) {
      try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: fn, args: args || [] }), '*'); } catch (e) {}
    }
    function off() { send('unloadModule', ['captions']); send('unloadModule', ['cc']); }
    function hello() {
      try { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: f.id || 'yt' }), '*'); } catch (e) {}
      [400, 1200, 2500, 5000, 9000].forEach(function (t) { setTimeout(off, t); });
    }
    f.addEventListener('load', function () { last = -2; hello(); });
    hello();
    window.addEventListener('message', function (e) {
      if (e.source !== f.contentWindow) return;
      var d;
      try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
      if (!d) return;
      var st = null;
      if (d.event === 'onStateChange') st = d.info;
      else if (d.event === 'infoDelivery' && d.info && typeof d.info.playerState === 'number') st = d.info.playerState;
      if (d.event === 'onReady') off();
      if (st !== null && st !== last) { last = st; if (st === 1 || st === 3) off(); }
    });
  }
  document.querySelectorAll('iframe[src*="youtube"]').forEach(setup);
})();
