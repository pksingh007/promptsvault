(() => {
  "use strict";

  const { categories, prompts } = window.promptVault;
  const find = (id) => document.getElementById(id);
  const search = find("search");
  const tagFilter = find("tag-filter");
  const formatFilter = find("format-filter");
  const categoryControls = find("category-controls");
  const savedToggle = find("saved-toggle");
  const savedCount = find("saved-count");
  const themeToggle = find("theme-toggle");
  const grid = find("prompt-grid");
  const cardTemplate = find("prompt-card-template");
  const resultsTitle = find("results-title");
  const resultsCount = find("results-count");
  const emptyState = find("empty-state");
  const emptyTitle = find("empty-title");
  const emptyDescription = find("empty-description");
  const resetButton = find("reset-filters");
  const toast = find("toast");
  const dialog = find("prompt-dialog");
  const dialogStatus = find("dialog-status");
  const dialogText = find("dialog-prompt");
  const dialogShare = find("dialog-share");
  const normalize = (text) => text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "");
  const searchablePrompts = prompts.map((prompt) => ({
    prompt,
    searchText: normalize([
      prompt.title, prompt.description, prompt.text, prompt.format,
      categories[prompt.category].name, ...prompt.tags,
    ].join(" ")),
  }));
  const promptsById = new Map(prompts.map((prompt) => [prompt.id, prompt]));

  const storedBookmarks = readSetting("bookmarks");
  const bookmarks = new Set(Array.isArray(storedBookmarks)
    ? storedBookmarks.filter((id) => promptsById.has(id))
    : []);
  let activeCategory = "";
  let savedOnly = false;
  let activePrompt = null;
  let returnFocus = null;
  let toastTimer;

  function readSetting(key) {
    try {
      return JSON.parse(localStorage.getItem("pk-prompt-vault:" + key));
    } catch {
      return null;
    }
  }

  function saveSetting(key, value) {
    try {
      localStorage.setItem("pk-prompt-vault:" + key, JSON.stringify(value));
    } catch {
      // Keep the current session usable when browser storage is disabled.
    }
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === "dark";
    const label = isDark ? "Switch to light theme" : "Switch to dark theme";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
    themeToggle.querySelector("use").setAttribute("href", isDark ? "#icon-sun" : "#icon-moon");
  }

  const colorPreference = matchMedia("(prefers-color-scheme: dark)");
  const storedTheme = readSetting("theme");
  setTheme(storedTheme === "dark" || storedTheme === "light"
    ? storedTheme
    : colorPreference.matches ? "dark" : "light");

  themeToggle.addEventListener("click", () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(theme);
    saveSetting("theme", theme);
  });

  const tagNames = [...new Set(prompts.flatMap((prompt) => prompt.tags))];
  tagNames.sort((first, second) => first.localeCompare(second));
  tagNames.forEach((tag) => tagFilter.add(new Option(tag, tag)));

  const categoryButtons = new Map();
  for (const [key, label] of [
    ["", "All categories"],
    ...Object.entries(categories).map(([id, category]) => [id, category.name]),
  ]) {
    const button = document.createElement("button");
    button.className = "category-button";
    button.type = "button";
    button.textContent = label;
    const count = document.createElement("span");
    count.className = "category-count";
    count.setAttribute("aria-hidden", "true");
    button.append(count);
    button.addEventListener("click", () => {
      activeCategory = key;
      render();
    });
    categoryControls.append(button);
    categoryButtons.set(key, { button, count });
  }

  function resetFilters() {
    search.value = "";
    tagFilter.value = "";
    formatFilter.value = "";
    activeCategory = "";
  }

  search.addEventListener("input", render);
  tagFilter.addEventListener("change", render);
  formatFilter.addEventListener("change", render);
  savedToggle.addEventListener("click", () => {
    savedOnly = !savedOnly;
    resetFilters();
    render();
    find("library").scrollIntoView({ block: "start" });
  });
  resetButton.addEventListener("click", () => {
    if (savedOnly && bookmarks.size === 0) savedOnly = false;
    resetFilters();
    render();
    search.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.altKey || event.ctrlKey || event.metaKey || dialog.open) return;
    if (event.target instanceof HTMLElement
      && (event.target.isContentEditable || event.target.closest("input, textarea, select"))) return;
    event.preventDefault();
    search.focus();
    search.select();
  });

  function setBookmarkButton(button, prompt) {
    const saved = bookmarks.has(prompt.id);
    button.setAttribute("aria-pressed", saved);
    button.title = saved ? "Remove from saved prompts" : "Save prompt";
  }

  function updateBookmarkCount() {
    savedCount.textContent = bookmarks.size;
  }

  function toggleBookmark(prompt, button) {
    if (bookmarks.has(prompt.id)) {
      bookmarks.delete(prompt.id);
    } else {
      bookmarks.add(prompt.id);
    }
    saveSetting("bookmarks", [...bookmarks]);
    if (savedOnly) {
      const position = [...grid.querySelectorAll(".bookmark-button")].indexOf(button);
      render();
      const remainingButtons = grid.querySelectorAll(".bookmark-button");
      const next = remainingButtons[Math.min(position, remainingButtons.length - 1)] ?? savedToggle;
      next.focus();
    } else {
      updateBookmarkCount();
      setBookmarkButton(button, prompt);
    }
  }

  function buildCard(prompt) {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const category = categories[prompt.category];
    card.dataset.category = prompt.category;
    card.querySelector(".category-name").textContent = category.name;
    card.querySelector(".category-icon use").setAttribute("href", "#icon-" + category.icon);
    card.querySelector(".card-title").textContent = prompt.title;
    card.querySelector(".card-description").textContent = prompt.description;

    const bookmark = card.querySelector(".bookmark-button");
    bookmark.setAttribute("aria-label", "Save " + prompt.title);
    setBookmarkButton(bookmark, prompt);
    bookmark.addEventListener("click", () => toggleBookmark(prompt, bookmark));

    const tags = card.querySelector(".card-tags");
    for (const tag of prompt.tags) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tag-button";
      button.textContent = tag;
      button.setAttribute("aria-label", "Filter by " + tag);
      button.setAttribute("aria-pressed", tagFilter.value === tag);
      button.addEventListener("click", () => {
        tagFilter.value = tagFilter.value === tag ? "" : tag;
        render();
        tagFilter.focus();
      });
      tags.append(button);
    }

    const open = card.querySelector(".open-button");
    open.setAttribute("aria-label", "Open prompt " + prompt.title);
    open.addEventListener("click", () => openPrompt(prompt, open));

    const copy = card.querySelector(".copy-button");
    copy.setAttribute("aria-label", "Copy prompt " + prompt.title);
    copy.addEventListener("click", () => copyPrompt(prompt, copy));
    return card;
  }

  function render() {
    const terms = normalize(search.value.trim()).split(/\s+/).map((term) => term.replace(/^#/, ""));
    const tag = tagFilter.value;
    const format = formatFilter.value;
    const matchingPrompts = searchablePrompts
      .filter(({ prompt, searchText }) =>
        (!savedOnly || bookmarks.has(prompt.id))
        && (!tag || prompt.tags.includes(tag))
        && (!format || prompt.format === format)
        && terms.every((term) => searchText.includes(term)))
      .map(({ prompt }) => prompt);
    const categoryCounts = new Map([["", matchingPrompts.length]]);
    for (const prompt of matchingPrompts) {
      categoryCounts.set(prompt.category, (categoryCounts.get(prompt.category) ?? 0) + 1);
    }
    for (const [key, { button, count }] of categoryButtons) {
      button.setAttribute("aria-pressed", activeCategory === key);
      count.textContent = categoryCounts.get(key) ?? 0;
    }
    const results = activeCategory
      ? matchingPrompts.filter((prompt) => prompt.category === activeCategory)
      : matchingPrompts;

    savedToggle.setAttribute("aria-pressed", savedOnly);
    updateBookmarkCount();
    resultsTitle.textContent = savedOnly ? "Saved prompts" : (categories[activeCategory]?.name ?? "All prompts");
    resultsCount.textContent = results.length === 1 ? "1 prompt" : results.length + " prompts";
    grid.replaceChildren(...results.map(buildCard));
    emptyState.hidden = results.length > 0;
    const noBookmarks = savedOnly && bookmarks.size === 0;
    emptyTitle.textContent = noBookmarks ? "No saved prompts yet" : "No matching prompts";
    emptyDescription.textContent = noBookmarks
      ? "Use the bookmark button on a prompt to save it here."
      : "Try a different search or clear the filters.";
    resetButton.textContent = noBookmarks ? "Browse all prompts" : "Clear filters";
  }

  async function writeClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // The fallback also works when the site is opened from a local file.
      const focused = document.activeElement;
      const field = document.createElement("textarea");
      field.className = "clipboard-fallback";
      field.value = text;
      field.readOnly = true;
      (dialog.open ? dialog : document.body).append(field);
      field.select();
      try {
        return document.execCommand("copy");
      } catch {
        return false;
      } finally {
        field.remove();
        focused?.focus({ preventScroll: true });
      }
    }
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toastTimer = setTimeout(() => { toast.textContent = ""; }, 2400);
  }

  async function copyPrompt(prompt, trigger) {
    const copied = await writeClipboard(prompt.text);
    if (dialog.open && activePrompt === prompt) {
      dialogStatus.textContent = copied ? "Prompt copied." : "Select the prompt text to copy it.";
    } else if (copied) {
      showToast("Prompt copied.");
    } else if (!dialog.open) {
      openPrompt(prompt, trigger);
      dialogStatus.textContent = "Select the prompt text to copy it.";
    }
  }

  function openPrompt(prompt, trigger) {
    returnFocus = trigger;
    history.pushState({ promptVaultDialog: true }, "", "#" + prompt.id);
    syncDialog();
  }

  function syncDialog() {
    const prompt = promptsById.get(location.hash.slice(1));
    if (!prompt) {
      if (dialog.open) {
        dialog.close();
        (returnFocus?.isConnected ? returnFocus : search).focus({ preventScroll: true });
        returnFocus = null;
      }
      activePrompt = null;
      return;
    }
    if (dialog.open && activePrompt === prompt) return;
    activePrompt = prompt;
    find("dialog-title").textContent = prompt.title;
    find("dialog-description").textContent = prompt.description;
    find("dialog-meta").textContent = categories[prompt.category].name + " · " + prompt.format;
    dialogText.replaceChildren();
    for (const part of prompt.text.split(/(\[[^\]\n]+\])/g)) {
      if (part.startsWith("[") && part.endsWith("]")) {
        const placeholder = document.createElement("span");
        placeholder.className = "placeholder";
        placeholder.textContent = part;
        dialogText.append(placeholder);
      } else {
        dialogText.append(part);
      }
    }
    dialogStatus.textContent = "";
    if (!dialog.open) dialog.showModal();
    find("dialog-body").scrollTop = 0;
  }

  function closePrompt() {
    if (history.state?.promptVaultDialog) {
      history.back();
    } else {
      history.replaceState(null, "", location.pathname + location.search);
      syncDialog();
    }
  }

  addEventListener("popstate", syncDialog);
  addEventListener("hashchange", syncDialog);
  find("dialog-close").addEventListener("click", closePrompt);
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closePrompt();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right
      || event.clientY < bounds.top || event.clientY > bounds.bottom) closePrompt();
  });
  find("dialog-copy").addEventListener("click", () => copyPrompt(activePrompt));
  dialogShare.hidden = location.protocol === "file:";
  dialogShare.addEventListener("click", async () => {
    const copied = await writeClipboard(location.href);
    dialogStatus.textContent = copied ? "Link copied." : "Copy the link from the address bar.";
  });

  render();
  syncDialog();
})();
