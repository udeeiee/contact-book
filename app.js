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
const nameInput = document.querySelector("#name-input");
const phoneInput = document.querySelector("#phone-input");
const emailInput = document.querySelector("#email-input");
const groupInput = document.querySelector("#group-input");
const notesInput = document.querySelector("#notes-input");
const state = { contacts: [], search: "", group: "all", toastTimer: null };

function makeId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return "contact-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function loadContacts() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) => item && typeof item.name === "string").map((item) => ({
      id: typeof item.id === "string" ? item.id : makeId(),
      name: item.name.trim(),
      phone: typeof item.phone === "string" ? item.phone : "",
      email: typeof item.email === "string" ? item.email : "",
      group: VALID_GROUPS.includes(item.group) ? item.group : "Other",
      notes: typeof item.notes === "string" ? item.notes : "",
      favorite: Boolean(item.favorite),
      createdAt: typeof item.createdAt === "string" ? item.createdAt : new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

function saveContacts(contacts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    return true;
  } catch {
    showToast("Your browser could not save this change. Check its storage settings.");
    return false;
  }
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
  favorite.className = "favorite-button" + (contact.favorite ? " is-favorite" : "");
  favorite.type = "button";
  favorite.dataset.action = "favorite";
  favorite.setAttribute("aria-label", (contact.favorite ? "Remove " + contact.name + " from" : "Add " + contact.name + " to") + " favorites");
  favorite.setAttribute("aria-pressed", String(contact.favorite));
  favorite.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 2.75 5.57 6.15.9-4.45 4.33 1.05 6.12L12 17.03l-5.5 2.89 1.05-6.12L3.1 9.47l6.15-.9L12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  top.append(avatar, favorite);

  const name = document.createElement("h3");
  name.className = "contact-name";
  name.textContent = contact.name;
  const group = document.createElement("span");
  group.className = "contact-group group-" + contact.group.toLowerCase();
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

  card.append(top, name, group, details);
  if (contact.notes) {
    const note = document.createElement("p");
    note.className = "contact-note";
    note.textContent = contact.notes;
    card.append(note);
  }
  card.append(actions);
  return card;
}

function render() {
  const query = state.search.trim().toLocaleLowerCase();
  const visibleContacts = state.contacts.filter((contact) => {
    const matchesGroup = state.group === "all" || contact.group === state.group;
    const searchable = [contact.name, contact.phone, contact.email, contact.group, contact.notes].join(" ").toLocaleLowerCase();
    return matchesGroup && searchable.includes(query);
  });
  const fragment = document.createDocumentFragment();
  visibleContacts.forEach((contact, index) => fragment.append(createContactCard(contact, index)));
  contactList.replaceChildren(fragment);
  contactList.setAttribute("aria-busy", "false");
  emptyState.hidden = visibleContacts.length > 0;
  const noContacts = state.contacts.length === 0 && !query && state.group === "all";
  emptyTitle.textContent = noContacts ? "Your circle starts here." : "No people found.";
  emptyCopy.textContent = noContacts ? "Add the first person you want to keep close." : "Try another search or group, or add someone new.";
  emptyAddButton.hidden = !noContacts;
  document.querySelector("#total-count").textContent = String(state.contacts.length);
  document.querySelector("#favorite-count").textContent = String(state.contacts.filter((contact) => contact.favorite).length);
  document.querySelector("#group-count").textContent = String(new Set(state.contacts.map((contact) => contact.group)).size);
}

function updateFilterButtons() {
  document.querySelectorAll(".filter-chip").forEach((button) => {
    const active = button.dataset.filter.toLowerCase() === state.group.toLowerCase();
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function openNewContact() {
  form.reset();
  form.elements.namedItem("id").value = "";
  formError.hidden = true;
  saveButton.textContent = "Save contact →";
  dialog.showModal();
  nameInput.focus();
}

function openEditContact(contact) {
  form.reset();
  form.elements.namedItem("id").value = contact.id;
  nameInput.value = contact.name;
  phoneInput.value = contact.phone;
  emailInput.value = contact.email;
  groupInput.value = contact.group;
  notesInput.value = contact.notes;
  formError.hidden = true;
  saveButton.textContent = "Save changes →";
  dialog.showModal();
  nameInput.focus();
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
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();
  if (!name) return setFormError("Please enter a name.", nameInput);
  if (phone.replace(/\D/g, "").length < 7) return setFormError("Enter a phone number with at least 7 digits.", phoneInput);
  if (email && !emailInput.validity.valid) return setFormError("Enter a valid email address, or leave the field empty.", emailInput);

  const contactId = form.elements.namedItem("id").value;
  const existing = state.contacts.find((contact) => contact.id === contactId);
  const contact = {
    id: existing ? existing.id : makeId(),
    name,
    phone,
    email,
    group: VALID_GROUPS.includes(groupInput.value) ? groupInput.value : "Other",
    notes: notesInput.value.trim(),
    favorite: existing ? existing.favorite : false,
    createdAt: existing ? existing.createdAt : new Date().toISOString(),
  };
  const nextContacts = existing
    ? state.contacts.map((item) => item.id === contact.id ? contact : item)
    : [...state.contacts, contact];
  if (!saveContacts(nextContacts)) return;
  state.contacts = nextContacts;
  closeDialog();
  render();
  showToast(existing ? contact.name + "'s details were updated." : contact.name + " is in your circle now.");
}

function handleCardAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const card = button.closest("[data-contact-id]");
  const contact = state.contacts.find((item) => item.id === card.dataset.contactId);
  if (!contact) return;

  if (button.dataset.action === "edit") {
    openEditContact(contact);
    return;
  }
  if (button.dataset.action === "favorite") {
    const nextContacts = state.contacts.map((item) => item.id === contact.id ? { ...item, favorite: !item.favorite } : item);
    if (!saveContacts(nextContacts)) return;
    state.contacts = nextContacts;
    render();
    showToast(contact.favorite ? "Removed from favorites." : "Added to favorites.");
    return;
  }
  if (button.dataset.action === "delete" && window.confirm("Remove " + contact.name + " from your contacts?")) {
    const nextContacts = state.contacts.filter((item) => item.id !== contact.id);
    if (!saveContacts(nextContacts)) return;
    state.contacts = nextContacts;
    render();
    showToast(contact.name + " was removed.");
  }
}

function exportBackup() {
  const backup = {
    app: "Contact Book",
    version: 1,
    exportedAt: new Date().toISOString(),
    contacts: state.contacts,
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "contact-book-backup-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Your contact backup has been downloaded.");
}

async function handleImport(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = "";
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showToast("Choose a contact backup smaller than 2 MB.");
    return;
  }

  try {
    const backup = JSON.parse(await file.text());
    if (!backup || backup.app !== "Contact Book" || backup.version !== 1 || !Array.isArray(backup.contacts)) {
      throw new Error("Unsupported backup format");
    }
    const imported = backup.contacts.map((item) => {
      if (!item || typeof item.name !== "string" || typeof item.phone !== "string") return null;
      const name = item.name.trim();
      const phone = item.phone.trim();
      const email = typeof item.email === "string" ? item.email.trim() : "";
      const notes = typeof item.notes === "string" ? item.notes : "";
      const validEmail = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || name.length > 80 || phone.length > 32 || phone.replace(/\D/g, "").length < 7 || !validEmail) return null;
      return {
        id: typeof item.id === "string" ? item.id : makeId(),
        name,
        phone,
        email,
        group: VALID_GROUPS.includes(item.group) ? item.group : "Other",
        notes: notes.slice(0, 240),
        favorite: Boolean(item.favorite),
        createdAt: typeof item.createdAt === "string" ? item.createdAt : new Date().toISOString(),
      };
    });
    if (imported.some((contact) => contact === null)) throw new Error("Backup contains an invalid contact");

    const usedIds = new Set();
    imported.forEach((contact) => {
      if (!contact.id || usedIds.has(contact.id)) contact.id = makeId();
      usedIds.add(contact.id);
    });
    if (!window.confirm("Replace your current " + state.contacts.length + " contact(s) with " + imported.length + " from this backup?")) return;
    if (!saveContacts(imported)) return;
    state.contacts = imported;
    state.group = "all";
    state.search = "";
    searchInput.value = "";
    updateFilterButtons();
    render();
    showToast("Restored " + imported.length + " contact(s) from backup.");
  } catch {
    showToast("That file is not a valid Contact Book backup.");
  }
}
function handleSearchShortcut(event) {
  if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || dialog.open) return;
  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
  event.preventDefault();
  searchInput.focus();
}

document.querySelector("#add-button").addEventListener("click", openNewContact);
emptyAddButton.addEventListener("click", openNewContact);
document.querySelector(".close-dialog").addEventListener("click", closeDialog);
document.querySelector(".cancel-dialog").addEventListener("click", closeDialog);
document.querySelector("#import-button").addEventListener("click", () => document.querySelector("#import-input").click());
document.querySelector("#import-input").addEventListener("change", handleImport);
document.querySelector("#export-button").addEventListener("click", exportBackup);
form.addEventListener("submit", handleSubmit);
form.addEventListener("input", () => { formError.hidden = true; });
contactList.addEventListener("click", handleCardAction);
searchInput.addEventListener("input", () => { state.search = searchInput.value; render(); });
document.querySelectorAll(".filter-chip").forEach((button) => button.addEventListener("click", () => {
  state.group = button.dataset.filter;
  updateFilterButtons();
  render();
}));
document.addEventListener("keydown", handleSearchShortcut);
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY) {
    state.contacts = loadContacts();
    render();
  }
});
document.querySelector("#footer-year").textContent = String(new Date().getFullYear());
state.contacts = loadContacts();
updateFilterButtons();
render();
