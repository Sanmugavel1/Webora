

const IVY_CHAT_KEY = "lr_ivy_messages";
const IVY_SUGGESTIONS = [
  "Best toys for a 1 year old?",
  "Any offers today?",
  "Recommend a baby gift",
  "Do you ship COD?"
];

function ivyReadMessages() {
  try { return JSON.parse(sessionStorage.getItem(IVY_CHAT_KEY)) || []; } catch (e) { return []; }
}
function ivySaveMessages(msgs) {
  try { sessionStorage.setItem(IVY_CHAT_KEY, JSON.stringify(msgs)); } catch (e) {}
}

function ivyMarkup() {
  return `
  <div class="ivy-fab-wrap">
    <div class="ivy-panel" id="ivy-panel">
      <div class="ivy-panel-head">
        <div class="ivy-avatar">🧚</div>
        <div>
          <h4>Ivy — Royal Concierge</h4>
          <p><span class="ivy-online-dot"></span> Online now, powered by AI</p>
        </div>
        <button class="ivy-close" id="ivy-close" aria-label="Close chat">✕</button>
      </div>
      <div class="ivy-messages" id="ivy-messages"></div>
      <div class="ivy-suggestions" id="ivy-suggestions"></div>
      <form class="ivy-input-row" id="ivy-form">
        <input type="text" id="ivy-input" placeholder="Ask Ivy anything…" autocomplete="off">
        <button class="ivy-send-btn" id="ivy-send" type="submit" aria-label="Send">➤</button>
      </form>
    </div>
    <button class="ivy-fab" id="ivy-fab" aria-label="Chat with Ivy">
      🧚<span class="ivy-ping-dot"></span>
    </button>
  </div>`;
}

function ivyBubble(role, text) {
  const cls = role === "user" ? "user" : (role === "error" ? "err" : "bot");
  const div = document.createElement("div");
  div.className = "ivy-msg " + cls;
  div.textContent = text;
  return div;
}

function ivyScrollToBottom() {
  const box = document.getElementById("ivy-messages");
  if (box) box.scrollTop = box.scrollHeight;
}

function ivyRenderHistory() {
  const box = document.getElementById("ivy-messages");
  if (!box) return;
  box.innerHTML = "";
  const msgs = ivyReadMessages();
  if (!msgs.length) {
    box.appendChild(ivyBubble("bot", "👋 Hi, I'm Ivy — your Your Brand shopping concierge! Ask me about products, sizes, offers, or anything for your little one."));
  } else {
    msgs.forEach(m => box.appendChild(ivyBubble(m.role, m.content)));
  }
  ivyScrollToBottom();
}

function ivyShowTyping() {
  const box = document.getElementById("ivy-messages");
  const el = document.createElement("div");
  el.className = "ivy-typing";
  el.id = "ivy-typing-indicator";
  el.innerHTML = "<span></span><span></span><span></span>";
  box.appendChild(el);
  ivyScrollToBottom();
}
function ivyHideTyping() {
  const el = document.getElementById("ivy-typing-indicator");
  if (el) el.remove();
}

async function ivySend(text) {
  text = text.trim();
  if (!text) return;

  const msgs = ivyReadMessages();
  msgs.push({ role: "user", content: text });
  ivySaveMessages(msgs);

  const box = document.getElementById("ivy-messages");
  box.appendChild(ivyBubble("user", text));
  ivyScrollToBottom();

  const input = document.getElementById("ivy-input");
  const sendBtn = document.getElementById("ivy-send");
  input.value = "";
  input.disabled = true;
  sendBtn.disabled = true;
  ivyShowTyping();

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ history: msgs.slice(-10) })
    });
    const data = await res.json();
    ivyHideTyping();

    if (!res.ok || !data.reply) throw new Error(data.error || "No reply");

    const updated = ivyReadMessages();
    updated.push({ role: "assistant", content: data.reply });
    ivySaveMessages(updated);
    box.appendChild(ivyBubble("bot", data.reply));
  } catch (err) {
    ivyHideTyping();
    box.appendChild(ivyBubble("error", "Sorry, I couldn't connect just now. Please try again in a moment, or browse our categories above! 💛"));
  } finally {
    input.disabled = false;
    sendBtn.disabled = false;
    input.focus();
    ivyScrollToBottom();
  }
}

function initIvyWidget() {
  const root = document.createElement("div");
  root.innerHTML = ivyMarkup();
  document.body.appendChild(root.firstElementChild);

  ivyRenderHistory();

  const suggestBox = document.getElementById("ivy-suggestions");
  suggestBox.innerHTML = IVY_SUGGESTIONS.map(s => `<button type="button" class="ivy-chip">${s}</button>`).join("");
  suggestBox.querySelectorAll(".ivy-chip").forEach(chip => {
    chip.addEventListener("click", () => ivySend(chip.textContent));
  });

  const panel = document.getElementById("ivy-panel");
  document.getElementById("ivy-fab").addEventListener("click", () => {
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
      document.getElementById("ivy-input").focus();
      ivyScrollToBottom();
    }
  });
  document.getElementById("ivy-close").addEventListener("click", () => panel.classList.remove("open"));

  document.getElementById("ivy-form").addEventListener("submit", (e) => {
    e.preventDefault();
    ivySend(document.getElementById("ivy-input").value);
  });
}

document.addEventListener("DOMContentLoaded", initIvyWidget);
