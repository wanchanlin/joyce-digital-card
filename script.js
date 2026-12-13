const prompts = Array.from(document.querySelectorAll(".question"));
const note = document.querySelector(".selection-note");

prompts.forEach((prompt) => {
  prompt.addEventListener("click", () => {
    const willSelect = prompt.getAttribute("aria-pressed") !== "true";
    prompts.forEach((item) => item.setAttribute("aria-pressed", "false"));
    prompt.setAttribute("aria-pressed", String(willSelect));

    note.firstChild.textContent = willSelect
      ? "Conversation prompt selected"
      : "Choose a prompt for our chat ";
  });
});