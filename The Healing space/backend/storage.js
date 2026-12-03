const fs = require("node:fs/promises");
const path = require("node:path");

const DATA_FILE = path.resolve(process.env.DATA_FILE || path.join(__dirname, "data", "submissions.json"));
let writes = Promise.resolve();

function emptyStore() {
  return { inquiries: [], subscribers: [] };
}

async function readStore() {
  try {
    const data = JSON.parse(await fs.readFile(DATA_FILE, "utf8"));
    return {
      inquiries: Array.isArray(data.inquiries) ? data.inquiries : [],
      subscribers: Array.isArray(data.subscribers) ? data.subscribers : []
    };
  } catch (error) {
    if (error.code === "ENOENT") return emptyStore();
    throw error;
  }
}

async function writeStore(store) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const temporaryFile = `${DATA_FILE}.${process.pid}.tmp`;
  await fs.writeFile(temporaryFile, `${JSON.stringify(store, null, 2)}\n`, { mode: 0o600 });
  await fs.rename(temporaryFile, DATA_FILE);
}

async function initializeStore() {
  try {
    await fs.access(DATA_FILE);
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    await writeStore(emptyStore());
  }
}

function updateStore(update) {
  const operation = writes.then(async () => {
    const store = await readStore();
    const result = update(store);
    await writeStore(store);
    return result;
  });
  writes = operation.catch(() => {});
  return operation;
}

async function saveInquiry(inquiry) {
  await updateStore((store) => store.inquiries.push(inquiry));
}

function saveSubscriber(email) {
  return updateStore((store) => {
    if (store.subscribers.some((subscriber) => subscriber.email === email)) return false;
    store.subscribers.push({ email, createdAt: new Date().toISOString() });
    return true;
  });
}

module.exports = { DATA_FILE, initializeStore, saveInquiry, saveSubscriber };
