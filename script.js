const messageEl = document.getElementById("message");
const keyEl = document.getElementById("key");
const algoEl = document.getElementById("algo");
const resultEl = document.getElementById("result");
const msgEl = document.getElementById("msg");

function caesar(text, shift, decrypt) {
  if (decrypt) shift = (26 - shift) % 26;
  return text.replace(/[a-z]/gi, ch => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode((ch.charCodeAt(0) - base + shift) % 26 + base);
  });
}

function getShift(key) {
  const n = parseInt(key);
  return isNaN(n) ? 3 : ((n % 26) + 26) % 26;
}

document.getElementById("encryptBtn").addEventListener("click", () => {
  msgEl.textContent = "";
  const text = messageEl.value.trim();
  const key = keyEl.value;
  if (!text || !key) { msgEl.textContent = "Please enter message and key"; return; }

  const algo = algoEl.value;
  if (algo === "AES") resultEl.value = CryptoJS.AES.encrypt(text, key).toString();
  else if (algo === "DES") resultEl.value = CryptoJS.DES.encrypt(text, key).toString();
  else resultEl.value = caesar(text, getShift(key), false);
});

document.getElementById("decryptBtn").addEventListener("click", () => {
  msgEl.textContent = "";
  const text = messageEl.value.trim();
  const key = keyEl.value;
  if (!text || !key) { msgEl.textContent = "Please enter encrypted text and key"; return; }

  const algo = algoEl.value;
  try {
    let output = "";
    if (algo === "AES") output = CryptoJS.AES.decrypt(text, key).toString(CryptoJS.enc.Utf8);
    else if (algo === "DES") output = CryptoJS.DES.decrypt(text, key).toString(CryptoJS.enc.Utf8);
    else output = caesar(text, getShift(key), true);

    if (!output) throw new Error();
    resultEl.value = output;
  } catch {
    resultEl.value = "";
    msgEl.textContent = "Wrong key or invalid encrypted text";
  }
});

document.getElementById("copyBtn").addEventListener("click", () => {
  if (!resultEl.value) return;
  navigator.clipboard.writeText(resultEl.value);
  msgEl.style.color = "#28a745";
  msgEl.textContent = "Copied!";
  setTimeout(() => { msgEl.textContent = ""; msgEl.style.color = "#d9534f"; }, 1500);
});