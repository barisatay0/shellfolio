/** The only script of the site. Pages stay readable and usable without it. */

function toggleTheme() {
  const root = document.documentElement;
  const dark = getComputedStyle(root).colorScheme.includes("light dark")
    ? matchMedia("(prefers-color-scheme: dark)").matches
    : root.dataset.theme === "dark";
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // Storage can be blocked. The theme then lasts until the next page.
  }
}

async function copy(button: HTMLElement) {
  const label = button.querySelector("span");
  const { copy: text = "", copied = "" } = button.dataset;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // No permission: show the address, so that it can be selected.
    if (label) label.textContent = text;
    return;
  }
  if (!label || label.textContent === copied) return;
  const before = label.textContent;
  label.textContent = copied;
  setTimeout(() => (label.textContent = before), 2000);
}

const palette = document.querySelector<HTMLDialogElement>("#palette")!;
const input = palette.querySelector("input")!;
const empty = palette.querySelector<HTMLElement>("[data-empty]")!;
const options = [...palette.querySelectorAll<HTMLElement>("[role=option]")];
let selected: HTMLElement | undefined;

/** "Türkçe" is found by "turkce", and "İşlem" by "islem". */
const plain = (text: string) =>
  text
    .toLowerCase()
    .replaceAll("ı", "i")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");

function select(option?: HTMLElement) {
  selected?.setAttribute("aria-selected", "false");
  selected = option;
  option?.setAttribute("aria-selected", "true");
  option?.scrollIntoView({ block: "nearest" });
  input.setAttribute("aria-activedescendant", option?.id ?? "");
}

const visible = () => options.filter((option) => !option.hidden);

function filter() {
  const words = plain(input.value).split(/\s+/);
  for (const option of options) {
    const text = plain(option.dataset.search ?? "");
    option.hidden = !words.every((word) => text.includes(word));
  }
  const matches = visible();
  empty.hidden = matches.length > 0;
  select(matches[0]);
}

function openPalette() {
  if (palette.open) return;
  input.value = "";
  filter();
  palette.showModal();
}

input.addEventListener("input", filter);
input.addEventListener("keydown", (event) => {
  const matches = visible();
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step && matches.length) {
    event.preventDefault();
    const index = selected ? matches.indexOf(selected) : -1;
    select(matches.at((index + step) % matches.length));
  } else if (event.key === "Enter" && !event.isComposing) {
    event.preventDefault();
    selected?.click();
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (palette.open) palette.close();
    else openPalette();
  }
});

document.addEventListener("click", (event) => {
  // A click on the dialog itself is one on the backdrop around its content.
  if (event.target === palette) palette.close();
  if (!(event.target instanceof Element)) return;
  const target = event.target.closest<HTMLElement>(
    "[data-toggle-theme], [data-copy], [data-lang], [data-open-palette]",
  );
  if (!target) return;
  if ("toggleTheme" in target.dataset) toggleTheme();
  if ("copy" in target.dataset) void copy(target);
  if ("openPalette" in target.dataset) openPalette();
  if (target.dataset.lang)
    document.cookie = `lang=${target.dataset.lang}; path=/; max-age=31536000; samesite=lax`;
});
