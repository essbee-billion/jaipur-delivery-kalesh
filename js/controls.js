// Keep keyboard, steering and pedal contacts independent. Capture lets a thumb
// slide between adjacent buttons without lifting or losing another contact.
function createDrivingControls(isPlaying) {
  const panel = document.getElementById('touch-controls');
  const stick = document.getElementById('stick');
  const cap = document.getElementById('stick-cap');
  const buttons = [...document.querySelectorAll('[data-drive]')];
  const pickers = document.querySelectorAll('.layout-picker button');
  const keys = {};
  const contacts = new Map();
  let stickID = null, steer = 0, throttle = 0;
  const hints = {
    desktop:'WASD or arrows to drive. Shift for boost, Space for horn, E for chappal and Q for bomb.',
    buttons:'Hold the arrows to steer. Slide between gas, brake and boost. Hold brake to reverse.',
    stick:'Drag up to drive, down to brake or reverse. Lean left or right to turn. Pedals override vertical movement.'
  };
  const storeKey = 'jaipur.drive.v1';
  let mode = navigator.maxTouchPoints || matchMedia('(pointer:coarse)').matches ? 'buttons' : 'desktop';
  try {
    const saved = localStorage.getItem(storeKey);
    if (Object.hasOwn(hints, saved)) mode = saved;
  } catch {}

  function paint() {
    const pressed = new Set(contacts.values());
    for (const button of buttons) button.classList.toggle('held', pressed.has(button.dataset.drive));
    document.getElementById('slot-nitro').classList.toggle('held', pressed.has('nitro'));
  }

  function center() {
    stickID = null;
    steer = throttle = 0;
    stick.classList.remove('held');
    cap.style.transform = '';
  }

  function reset() {
    for (const key in keys) keys[key] = false;
    contacts.clear();
    center();
    paint();
  }

  function select(next) {
    reset();
    mode = next;
    panel.dataset.layout = mode;
    panel.classList.toggle('hidden', mode === 'desktop');
    for (const b of pickers) b.setAttribute('aria-pressed', String(b.dataset.mode === mode));
    document.getElementById('control-tip').textContent = hints[mode];
    document.getElementById('controls-strip').textContent = hints[mode] +
      ' Tap the map or press M for GPS. C changes the camera.';
  }
  for (const b of pickers) b.onclick = () => {
    select(b.dataset.mode);
    try { localStorage.setItem(storeKey,mode); } catch {}
  };
  select(mode);

  function release(e) {
    if (stickID === e.pointerId) center();
    if (contacts.delete(e.pointerId)) paint();
  }
  function capture(el,e) {
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
  }
  for (const button of [...buttons,document.getElementById('slot-nitro')]) {
    const zone = button.closest('[data-zone]');
    button.addEventListener('pointerdown',e => {
      if (!isPlaying() || e.button !== 0) return;
      capture(button,e);
      contacts.set(e.pointerId,button.dataset.drive || 'nitro');
      paint();
    });
    button.addEventListener('pointermove',e => {
      if (!zone || !contacts.has(e.pointerId)) return;
      const target = document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drive]');
      const last = contacts.get(e.pointerId);
      if (target && zone.contains(target)) {
        if (last !== target.dataset.drive) {
          contacts.set(e.pointerId,target.dataset.drive);
          paint();
        }
      } else {
        const r = zone.getBoundingClientRect();
        if (e.clientX<r.left-24 || e.clientX>r.right+24 || e.clientY<r.top-24 || e.clientY>r.bottom+24){
          contacts.set(e.pointerId,null);
          paint();
        }
      }
    });
  }

  // Radial clamping keeps diagonals smooth. Independent dead zones prevent
  // accidental steering on a straight or reversing on a horizontal drag.
  function axis(v,dead) {
    const t = Math.max(0,(Math.abs(v)-dead)/(1-dead));
    return Math.sign(v)*t*(.68+.32*t);
  }
  function drag(e) {
    if (e.pointerId !== stickID) return;
    const r=stick.getBoundingClientRect();
    const dx=e.clientX-r.left-r.width/2, dy=e.clientY-r.top-r.height/2;
    const reach=r.width*.32;
    const scale=Math.max(reach,Math.hypot(dx,dy));
    const x=dx/scale, y=dy/scale;
    steer=axis(x,.115);
    throttle=axis(-y,.2);
    cap.style.transform='translate('+x*reach+'px,'+y*reach+'px)';
  }
  stick.addEventListener('pointerdown',e=>{
    if (!isPlaying() || e.button !== 0 || stickID !== null) return;
    capture(stick,e);
    stickID=e.pointerId;
    stick.classList.add('held');
    drag(e);
  });
  stick.addEventListener('pointermove',drag);
  for (const event of ['pointerup','pointercancel','lostpointercapture']) {
    window.addEventListener(event,release,true);
  }
  panel.addEventListener('contextmenu',e=>e.preventDefault());
  window.addEventListener('orientationchange',reset);
  document.addEventListener('visibilitychange',()=>{if (document.hidden) reset()});

  function sample() {
    const active = new Set(contacts.values());
    const left = keys.left || active.has('left'), right = keys.right || active.has('right');
    const pedal = keys.down || active.has('down') ? -1 :
      keys.up || active.has('up') || active.has('nitro') ? 1 : throttle;
    return {
      steering: left || right ? Number(right)-Number(left) : steer,
      up: Math.max(0,pedal),
      down: Math.max(0,-pedal),
      nitro: pedal>=0 && (keys.nitro || active.has('nitro'))
    };
  }
  return {keys, reset, sample, get touch(){return mode !== 'desktop'}};
}
