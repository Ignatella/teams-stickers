// Firefox partitions IndexedDB for extension frames embedded in a web page,
// so the picker goes through the background script.
export async function listStickers() {
  const list = await chrome.runtime.sendMessage({ type: 'db-list' });
  return list.map((s) => ({ ...s, blob: new Blob([s.blob.buf], { type: s.blob.type }) }));
}

export const updateSticker = (id, patch) => chrome.runtime.sendMessage({ type: 'db-update', id, patch });
