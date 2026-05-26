document.addEventListener("keydown", (e) => {
  const activeElement = document.activeElement;

  const isTyping =
    activeElement instanceof HTMLInputElement ||
    activeElement instanceof HTMLTextAreaElement ||
    activeElement?.isContentEditable;

  // Ne aktiviraj shortcut dok korisnik tipka
  if (isTyping) return;

  // "H" → homepage
  if (e.key.toLowerCase() === "h") {
    e.preventDefault();

    const homepage = `${window.location.protocol}//${window.location.hostname}`;

    window.location.href = homepage;
  }
});