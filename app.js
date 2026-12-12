const form = document.getElementById("comment-form");
const nameInput = document.getElementById("name");
const commentInput = document.getElementById("comment");
const formMessage = document.getElementById("form-message");
const commentsList = document.getElementById("comments-list");
const commentsCount = document.getElementById("comments-count");
const emptyState = document.getElementById("empty-state");
const nameCount = document.getElementById("name-count");
const commentCount = document.getElementById("comment-count");

const comments = [];
let nextCommentId = 1;

function updateCounters() {
  nameCount.textContent = `${nameInput.value.length} / 30`;
  commentCount.textContent = `${commentInput.value.length} / 200`;
}

function showMessage(message, type = "error") {
  formMessage.textContent = message;
  formMessage.classList.toggle("success", type === "success");
}

function validateComment(name, comment) {
  if (!name) {
    return "Введите имя.";
  }
  if (name.length < 2 || name.length > 30) {
    return "Имя должно содержать от 2 до 30 символов.";
  }
  if (!comment) {
    return "Комментарий не должен быть пустым.";
  }
  if (comment.length > 200) {
    return "Комментарий не должен превышать 200 символов.";
  }
  return "";
}

function formatTime(date) {
  return new Intl.DateTimeFormat("ru-RU", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function createCommentElement(comment) {
  const article = document.createElement("article");
  article.className = "comment-card";
  article.dataset.commentId = String(comment.id);

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = comment.name.trim().charAt(0).toUpperCase();

  const content = document.createElement("div");
  content.className = "comment-content";

  const topline = document.createElement("div");
  topline.className = "comment-topline";

  const author = document.createElement("span");
  author.className = "comment-author";
  author.textContent = comment.name;

  const time = document.createElement("time");
  time.className = "comment-time";
  time.dateTime = comment.createdAt.toISOString();
  time.textContent = formatTime(comment.createdAt);

  const message = document.createElement("p");
  message.className = "comment-text";
  message.textContent = comment.text;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.textContent = "Удалить";
  deleteButton.setAttribute("aria-label", `Удалить комментарий пользователя ${comment.name}`);
  deleteButton.addEventListener("click", () => {
    removeComment(comment.id);
  });

  topline.append(author, time);
  content.append(topline, message, deleteButton);
  article.append(avatar, content);

  return article;
}

function renderComments() {
  commentsList.replaceChildren();
  commentsCount.textContent = String(comments.length);

  if (comments.length === 0) {
    commentsList.append(emptyState);
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  const fragment = document.createDocumentFragment();

  [...comments].reverse().forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });

  commentsList.append(fragment);
}

function removeComment(commentId) {
  const index = comments.findIndex((comment) => comment.id === commentId);
  if (index === -1) return;

  comments.splice(index, 1);
  renderComments();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const comment = commentInput.value.trim();
  const error = validateComment(name, comment);

  if (error) {
    showMessage(error);
    return;
  }

  const newComment = {
    id: nextCommentId++,
    name,
    text: comment,
    createdAt: new Date()
  };

  comments.push(newComment);
  renderComments();
  form.reset();
  updateCounters();
  showMessage("Комментарий успешно добавлен.", "success");
  nameInput.focus();
});

nameInput.addEventListener("input", updateCounters);
commentInput.addEventListener("input", updateCounters);

updateCounters();
renderComments();
