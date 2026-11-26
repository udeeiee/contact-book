const STORAGE_KEY = "contact-book.contacts.v1";
const VALID_GROUPS = ["Friend", "Family", "Work", "Other"];

const contactList = document.querySelector("#contact-list");
const emptyState = document.querySelector("#empty-state");
const emptyTitle = document.querySelector("#empty-title");
const emptyCopy = document.querySelector("#empty-copy");
const emptyAddButton = document.querySelector("#empty-add-button");
const dialog = document.querySelector("#contact-dialog");
const form = document.querySelector("#contact-form");
const searchInput = document.querySelector("#search-input");
const toast = document.querySelector("#toast");
const formError = document.querySelector("#form-error");
const saveButton = document.querySelector("#save-button");
const state = { contacts: [], search: "", toastTimer: null };

function loadContacts() {
  try {
    const storedContacts = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(storedContacts) ? storedContacts : [];
  } catch {
    return [];
  }
}

function saveContacts(contacts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    return true;
  } catch {
    showToast("Your browser could not save this contact. Check its storage settings.");
    return false;
  }
}

function makeId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return "contact-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function initialsFor(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

function icon(markup) {
  const span = document.createElement("span");
  span.innerHTML = markup;
  return span;
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => { toast.hidden = true; }, 3200);
}

function createDetail(markup, text, href) {
  const detail = document.createElement("div");
  detail.className = "contact-detail";
  detail.append(icon(markup));
  const value = document.createElement(href ? "a" : "span");
  value.textContent = text;
  if (href) value.href = href;
  detail.append(value);
  return detail;
}

function createContactCard(contact, index) {
  const card = document.createElement("article");
  card.className = "contact-card";
  card.dataset.contactId = contact.id;

  const top = document.createElement("div");
  top.className = "contact-card-top";
  const avatar = document.createElement("div");
  avatar.className = "contact-avatar tone-" + (index % 6);
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = initialsFor(contact.name);
  const favorite = document.createElement("button");
  favorite.className = "favorite-button";
  favorite.type = "button";
  favorite.setAttribute("aria-label", "Favorite " + contact.name);
  favorite.setAttribute("aria-pressed", "false");
  favorite.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 2.75 5.57 6.15.9-4.45 4.33 1.05 6.12L12 17.03l-5.5 2.89 1.05-6.12L3.1 9.47l6.15-.9L12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  top.append(avatar, favorite);

  const name = document.createElement("h3");
  name.className = "contact-name";
  name.textContent = contact.name;
  const group = document.createElement("span");
  group.className = "contact-group";
  group.textContent = contact.group;

  const details = document.createElement("div");
  details.className = "contact-details";
  details.append(createDetail('<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.3 3.75h3l1.4 3.6-1.85 1.25a14 14 0 0 0 5.55 5.55l1.25-1.85 3.6 1.4v3a1.55 1.55 0 0 1-1.7 1.55A16.65 16.65 0 0 1 5.75 5.45 1.55 1.55 0 0 1 7.3 3.75Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>', contact.phone, "tel:" + contact.phone.replace(/[^+\d]/g, "")));
  if (contact.email) {
    details.append(createDetail('<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.25" y="5" width="17.5" height="14" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="m4.5 7 7.5 5.5L19.5 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>', contact.email, "mailto:" + contact.email));
  }

  const actions = document.createElement("div");
  actions.className = "contact-actions";
  const edit = document.createElement("button");
  edit.className = "card-action";
  edit.type = "button";
  edit.dataset.action = "edit";
  edit.textContent = "Edit";
  const remove = document.createElement("button");
  remove.className = "card-action delete-action";
  remove.type = "button";
  remove.dataset.action = "delete";
  remove.textContent = "Remove";
  actions.append(edit, remove);

  card.append(top, name, group, details, actions);
  return card;
}

function render() {
  const query = state.search.trim().toLocaleLowerCase();
  const visibleContacts = state.contacts.filter((contact) => {
    const searchable = [contact.name, contact.phone, contact.email, contact.group, contact.notes].join(" ").toLocaleLowerCase();
    return searchable.includes(query);
  });
  const fragment = document.createDocumentFragment();
  visibleContacts.forEach((contact, index) => fragment.append(createContactCard(contact, index)));
  contactList.replaceChildren(fragment);
  contactList.setAttribute("aria-busy", "false");
  emptyState.hidden = visibleContacts.length > 0;
  emptyTitle.textContent = state.contacts.length === 0 ? "Your circle starts here." : "No people found.";
  emptyCopy.textContent = state.contacts.length === 0 ? "Add the first person you want to keep close." : "Try another search, or add someone new.";
  emptyAddButton.hidden = state.contacts.length > 0;
  document.querySelector("#total-count").textContent = String(state.contacts.length);
  document.querySelector("#favorite-count").textContent = "0";
  document.querySelector("#group-count").textContent = String(new Set(state.contacts.map((contact) => contact.group)).size);
}

function openNewContact() {
  form.reset();
  form.elements.namedItem("id").value = "";
  formError.hidden = true;
  saveButton.firstChild.textContent = "Save contact ";
  dialog.showModal();
  document.querySelector("#name-input").focus();
}

function closeDialog() {
  dialog.close();
  formError.hidden = true;
}

function setFormError(message, input) {
  formError.textContent = message;
  formError.hidden = false;
  if (input) input.focus();
}

function handleSubmit(event) {
  event.preventDefault();
  const nameInput = document.querySelector("#name-input");
  const phoneInput = document.querySelector("#phone-input");
  const emailInput = document.querySelector("#email-input");
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();
  if (!name) return setFormError("Please enter a name.", nameInput);
  if (phone.replace(/\D/g, "").length < 7) return setFormError("Enter a phone number with at least 7 digits.", phoneInput);
  if (email && !emailInput.validity.valid) return setFormError("Enter a valid email address, or leave the field empty.", emailInput);

  const contact = {
    id: makeId(),
    name,
    phone,
    email,
    group: VALID_GROUPS.includes(form.elements.namedItem("group").value) ? form.elements.namedItem("group").value : "Other",
    notes: document.querySelector("#notes-input").value.trim(),
    favorite: false,
  };
  const nextContacts = [...state.contacts, contact];
  if (!saveContacts(nextContacts)) return;
  state.contacts = nextContacts;
  closeDialog();
  render();
  showToast("" + contact.name + " is in your circle now.");
}

function handleCardAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const card = button.closest("[data-contact-id]");
  const contact = state.contacts.find((item) => item.id === card.dataset.contactId);
  if (!contact || button.dataset.action !== "delete") return;
  if (!window.confirm("Remove " + contact.name + " from your contacts?")) return;
  const nextContacts = state.contacts.filter((item) => item.id !== contact.id);
  if (!saveContacts(nextContacts)) return;
  state.contacts = nextContacts;
  render();
  showToast(contact.name + " was removed.");
}

document.querySelector("#add-button").addEventListener("click", openNewContact);
emptyAddButton.addEventListener("click", openNewContact);
document.querySelector(".close-dialog").addEventListener("click", closeDialog);
document.querySelector(".cancel-dialog").addEventListener("click", closeDialog);
form.addEventListener("submit", handleSubmit);
contactList.addEventListener("click", handleCardAction);
searchInput.addEventListener("input", () => { state.search = searchInput.value; render(); });
document.querySelector("#footer-year").textContent = String(new Date().getFullYear());
state.contacts = loadContacts();
render();
