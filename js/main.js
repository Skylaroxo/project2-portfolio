// Project 2: Skylar Zhang Portfolio. Shared by index.html, detail.html and contact.html.
// AI use: Claude generated the empty starter framework and helped me plan, compare, check and debug my code.
// Where I adopted Claude's suggestions, I tested and changed them. I understand and can explain every line.

// REQUIRED 1: DARK MODE TOGGLE
// - #themeBtn switches data-bs-theme on <html> between "light" and "dark".
// - Change the button text and update aria-pressed.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// DYNAMIC CONTENT (index.html only)
// - detailsButton(project): a link if the project has one, otherwise a button that opens the dialog.
//   PDFs and outside sites open in a new tab; the case study page opens in the same tab.
function detailsButton(project) {
  if (project.link === "detail.html") {
    return `<a href="${project.link}" class="btn-outline theme-primary">Details</a>`;
  } else if (project.link !== "") {
    return `<a href="${project.link}" class="btn-outline theme-primary" target="_blank" rel="noopener">Details</a>`;
  }
  return `<button type="button" class="btn-outline theme-primary details-btn" data-id="${project.id}"
            data-bs-toggle="dialog" data-bs-target="#projectDialog">Details</button>`;
}

// - cardHTML(project): returns the HTML for one card
//   (image with alt, title, category, short text, Details link, Save button).
function cardHTML(project) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100 project-card">
        <img src="${project.image}" alt="${project.alt}" class="card-img-top object-fit-cover">
        <div class="card-body d-flex flex-column">
          <p class="card-meta">${project.year} · ${project.category}</p>
          <h3 class="card-title">${project.title}</h3>
          <p class="card-role">${project.role}</p>
          <p>${project.description}</p>
          <div class="card-actions mt-auto">
            ${detailsButton(project)}
            <button type="button" class="btn-solid theme-primary save-btn"
                    data-id="${project.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </article>
    </div>`;
}
// - Draw the cards into #projectList with map and join.
const projectList = document.querySelector("#projectList");
if (projectList) {
  projectList.innerHTML = projects.map(cardHTML).join("");
}


// REQUIRED 2: SAVED ITEMS COUNTER
// - One listener on #projectList for the Save and Details buttons.
// - Save: toggle the saved state (text and style) and aria-pressed, then update the navbar count.
// - Details (self-portraits): fill the dialog with that project's text.
//   Bootstrap opens the dialog because the button has data-bs-toggle="dialog".
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

if (projectList) {
  projectList.addEventListener("click", (event) => {
    const saveBtn = event.target.closest(".save-btn");
    const detailsBtn = event.target.closest(".details-btn");

    if (saveBtn) {
      const id = Number(saveBtn.dataset.id);
      const isSaved = saveBtn.classList.toggle("is-saved");
      saveBtn.textContent = isSaved ? "Saved" : "Save";
      saveBtn.setAttribute("aria-pressed", isSaved);

      if (isSaved) {
        savedIds.push(id);
      } else {
        savedIds.splice(savedIds.indexOf(id), 1);
      }
      savedCount.textContent = savedIds.length;
    }

    if (detailsBtn) {
      const id = Number(detailsBtn.dataset.id);
      let project;
      for (const item of projects) {
        if (item.id === id) {
          project = item;
        }
      }
      document.querySelector("#dialogTitle").textContent = project.title;
      document.querySelector("#dialogImg").src = project.image;
      document.querySelector("#dialogImg").alt = project.alt;
      document.querySelector("#dialogMeta").textContent = `${project.year} · ${project.role}`;
      document.querySelector("#dialogText").textContent = project.details;
    }
  });
}

// EXTRA FEATURE 1: LIVE CHARACTER COUNTER (contact.html only)
// - Every time the visitor types in #message, show how many characters they used out of 500.
const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

if (message) {
  message.addEventListener("input", () => {
    charCount.textContent = `${message.value.length} / 500 characters`;
  });
}

// EXTRA FEATURE 2: READ MORE / SHOW LESS (detail.html only)
// - #readMoreBtn toggles d-none on #moreText, changes its text and updates aria-expanded.
const readMoreBtn = document.querySelector("#readMoreBtn");
const moreText = document.querySelector("#moreText");

if (readMoreBtn) {
  readMoreBtn.addEventListener("click", () => {
    const isHidden = moreText.classList.toggle("d-none");

    if (isHidden == true) {
      readMoreBtn.textContent = "Read more";
      readMoreBtn.setAttribute("aria-expanded", "false");
    } else {
      readMoreBtn.textContent = "Show less";
      readMoreBtn.setAttribute("aria-expanded", "true");
    }
  });
}
