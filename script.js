(function () {
  var form = document.getElementById('book');
  var dateEl = document.getElementById('date');
  var slotsEl = document.getElementById('slots');
  var errEl = document.getElementById('err');
  var dlg = document.getElementById('confirm');
  var HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]; // last start 7:00 PM, closing 8:00 PM
 
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function label(h) { return (h % 12 || 12) + ':00 ' + (h >= 12 ? 'PM' : 'AM'); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
 
  var now = new Date();
  var todayStr = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  dateEl.min = todayStr;
 
  // Replace this with a real lookup from your booking system or backend.
  function taken(dateStr, h) {
    var n = 0;
    for (var i = 0; i < dateStr.length; i++) n += dateStr.charCodeAt(i) * (i + 3);
    return (n * (h + 7)) % 5 === 0;
  }
 
  function renderSlots() {
    errEl.textContent = '';
    slotsEl.innerHTML = '';
    if (!dateEl.value) {
      slotsEl.innerHTML = '<p class="hint">Pick a date to see available times.</p>';
      return;
    }
    var isToday = dateEl.value === todayStr;
    var count = 0;
    HOURS.forEach(function (h) {
      var off = taken(dateEl.value, h) || (isToday && h <= now.getHours());
      var lab = document.createElement('label');
      var inp = document.createElement('input');
      var sp = document.createElement('span');
      inp.type = 'radio'; inp.name = 'time'; inp.value = label(h); inp.disabled = off;
      sp.textContent = label(h);
      lab.appendChild(inp); lab.appendChild(sp); slotsEl.appendChild(lab);
      if (!off) count++;
    });
    if (!count) slotsEl.innerHTML = '<p class="hint">No times left on this date. Please try another day.</p>';
  }
  dateEl.addEventListener('change', renderSlots);
 
  function row(k, v) {
    var d = document.createElement('div');
    var dt = document.createElement('dt'); dt.textContent = k;
    var dd = document.createElement('dd'); dd.textContent = v;
    d.appendChild(dt); d.appendChild(dd);
    return d;
  }
 
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var time = form.querySelector('input[name="time"]:checked');
    if (!time) { errEl.textContent = 'Please choose an available time.'; return; }
    var name = form.elements.name.value.trim();
    var treatment = form.querySelector('input[name="treatment"]:checked').value;
    var dateText = parse(dateEl.value).toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
 
    document.getElementById('c-msg').textContent = 'Thank you, ' + name.split(' ')[0] + '. Here are your details.';
    var list = document.getElementById('c-list');
    list.innerHTML = '';
    list.appendChild(row('Treatment', treatment));
    list.appendChild(row('Date', dateText));
    list.appendChild(row('Time', time.value));
    list.appendChild(row('Where', '123 Lotus Lane, Davao City'));
    list.appendChild(row('Email', form.elements.email.value.trim()));
 
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    form.reset();
    renderSlots();
  });
 
  document.getElementById('c-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();
 