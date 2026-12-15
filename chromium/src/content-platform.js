function dispatchPaste(el, file) {
  const dt = new DataTransfer();
  dt.items.add(file);
  el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
}

function dispatchDrop(el, file) {
  const dt = new DataTransfer();
  dt.items.add(file);
  const r = el.getBoundingClientRect();
  const opts = { dataTransfer: dt, bubbles: true, cancelable: true, clientX: r.left + 10, clientY: r.top + 10 };
  el.dispatchEvent(new DragEvent('dragenter', opts));
  el.dispatchEvent(new DragEvent('dragover', opts));
  el.dispatchEvent(new DragEvent('drop', opts));
}

async function platformInsert(el, file, _blob, { attempt }) {
  return (await attempt(el, file, dispatchPaste)) || (await attempt(el, file, dispatchDrop));
}
