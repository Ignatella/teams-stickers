// Firefox drops files from synthetic paste/drop events, so paste from the real clipboard
async function platformInsert(el, _file, blob, { attempt, copyToClipboard }) {
  if (!(await copyToClipboard(blob))) return false;
  el.focus();
  return attempt(el, null, () => document.execCommand('paste'));
}
