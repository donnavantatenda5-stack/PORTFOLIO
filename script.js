(function(){
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var eyebrowEl = document.getElementById('eyebrow-text');
  var nameEl = document.getElementById('name-text');

  var eyebrowStr = "AVAILABLE FOR OPPORTUNITIES";
  // name is typed as plain text, with a line break after "Tatenda" and an accent period at the end
  var nameLine1 = "Donnavan Tatenda";
  var nameLine2 = "Chivishe";

  if (reduceMotion) {
    eyebrowEl.textContent = eyebrowStr;
    nameEl.innerHTML = nameLine1 + "<br>" + nameLine2 + '<span class="accent-text">.</span>';
    return;
  }

  var cursor1 = document.createElement('span');
  cursor1.className = 'type-cursor';
  eyebrowEl.appendChild(cursor1);

  function typeInto(el, text, speed, cursorEl, onDone){
    var i = 0;
    (function step(){
      if(i <= text.length){
        el.textContent = text.slice(0, i);
        if(cursorEl) el.appendChild(cursorEl);
        i++;
        setTimeout(step, speed);
      } else if (onDone) {
        onDone();
      }
    })();
  }

  function typeName(){
    var cursor2 = document.createElement('span');
    cursor2.className = 'type-cursor';

    var full = nameLine1 + "\n" + nameLine2;
    var i = 0;
    (function step(){
      if(i <= full.length){
        var slice = full.slice(0, i);
        var parts = slice.split("\n");
        var html = parts[0];
        if(parts.length > 1){
          html += "<br>" + parts[1];
        }
        nameEl.innerHTML = html;
        nameEl.appendChild(cursor2);
        i++;
        setTimeout(step, 55);
      } else {
        nameEl.innerHTML = nameLine1 + "<br>" + nameLine2 + '<span class="accent-text">.</span>';
      }
    })();
  }

  typeInto(eyebrowEl, eyebrowStr, 40, cursor1, function(){
    setTimeout(typeName, 200);
  });
})();
