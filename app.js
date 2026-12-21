const channelNames = {
  general: "general",
  introductions: "introductions",
  projects: "projects",
  "off-topic": "off-topic"
};

const channelButtons = document.querySelectorAll(".channel");
const channelHeading = document.querySelector("#channel-name");
const composer = document.querySelector("#composer");
const messageInput = document.querySelector("#message-input");
const messages = document.querySelector("#messages");

channelButtons.forEach((button) => {
  button.addEventListener("click", () => {
    channelButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");

    const channel = button.dataset.channel;
    channelHeading.textContent = channelNames[channel] || channel;
    messageInput.placeholder = `Message #${channel}`;
  });
});

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = messageInput.value.trim();
  if (!value) return;

  const article = document.createElement("article");
  article.className = "message";

  const avatar = document.createElement("div");
  avatar.className = "avatar avatar-you";
  avatar.textContent = "A";

  const body = document.createElement("div");
  body.className = "message-body";

  const meta = document.createElement("div");
  meta.className = "message-meta";

  const author = document.createElement("strong");
  author.textContent = "You";

  const time = document.createElement("time");
  time.textContent = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date());

  const text = document.createElement("p");
  text.textContent = value;

  meta.append(author, time);
  body.append(meta, text);
  article.append(avatar, body);
  messages.append(article);
  messageInput.value = "";
  messages.scrollTop = messages.scrollHeight;
});
