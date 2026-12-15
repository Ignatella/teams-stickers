import { listStickers, updateSticker } from './db.js';

chrome.action.onClicked.addListener(() => chrome.runtime.openOptionsPage());

const toWire = async (s) => ({ ...s, blob: { type: s.blob.type, buf: await s.blob.arrayBuffer() } });

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === 'open-manager') chrome.runtime.openOptionsPage();
  if (msg?.type === 'db-list') {
    listStickers()
      .then((list) => Promise.all(list.map(toWire)))
      .then(sendResponse, () => sendResponse([]));
    return true;
  }
  if (msg?.type === 'db-update') updateSticker(msg.id, msg.patch);
});
