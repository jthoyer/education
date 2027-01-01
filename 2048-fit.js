// Phones and iPads: scale the hosted 2048 page so its board fills the frame.
// We cannot style another site's page, so we size the frame to suit one of its
// two layouts (phone or wide) and scale the whole frame up or down.
(function () {
  var frame = document.querySelector(".game-frame");
  var card = document.querySelector(".frame-card");
  var touch = window.matchMedia("(max-width:760px), (any-pointer:coarse) and (max-width:1366px)");
  // width/height: the part of the hosted page to show. top: margin to trim off.
  var LAYOUTS = [
    { width: 320, height: 435, top: 8, board: 280 },
    { width: 540, height: 724, top: 62, board: 500 }
  ];

  function fit() {
    if (!touch.matches) { frame.removeAttribute("style"); return; }
    var w = card.clientWidth, h = card.clientHeight, best;
    LAYOUTS.forEach(function (l) {
      var scale = Math.min(w / l.width, h / l.height);
      if (!best || scale * l.board > best.scale * best.board) {
        best = { width: l.width, height: l.height, top: l.top, board: l.board, scale: scale };
      }
    });
    var style = frame.style;
    style.position = "absolute";
    style.transformOrigin = "0 0";
    style.width = best.width + "px";
    style.height = h / best.scale + best.top + "px";
    style.left = (w - best.width * best.scale) / 2 + "px";
    style.top = -best.top * best.scale + "px";
    style.transform = "scale(" + best.scale + ")";
    card.style.background = "#faf8ef"; // the hosted page's own background
  }

  new ResizeObserver(fit).observe(card);
  touch.addEventListener("change", fit);
})();
