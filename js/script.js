// MBSTU ICT Course Portfolio — shared behaviour

document.addEventListener("DOMContentLoaded", () => {
  // Copy-to-clipboard for every code block
  document.querySelectorAll(".code-block").forEach((block) => {
    const btn = block.querySelector(".copy-btn");
    const codeEl = block.querySelector("pre code");
    if (!btn || !codeEl) return;

    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(codeEl.innerText);
        const original = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(() => (btn.textContent = original), 1600);
      } catch (err) {
        btn.textContent = "Press Ctrl+C";
      }
    });
  });

  // Highlight active file in the sidebar file-tree based on current URL
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".file-tree a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href.endsWith(path)) {
      link.classList.add("active");
    }
  });
});
