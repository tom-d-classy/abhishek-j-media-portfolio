const projects = window.portfolioProjects;
const gallery = document.querySelector('#projects');
const dialog = document.querySelector('dialog');
const preview = document.querySelector('#preview');
const viewerTitle = document.querySelector('#viewer-title');
const position = document.querySelector('#position');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
let activeProject;
let activePage;

function showPage(index) {
  activePage = index;
  const count = activeProject.images.length;
  preview.src = activeProject.images[index];
  const label = activeProject.type === 'pdf' ? 'page' : 'design';
  preview.alt = count > 1 ? `${activeProject.title}, ${label} ${index + 1}` : activeProject.title;
  viewerTitle.textContent = activeProject.title;
  position.textContent = count > 1 ? `${index + 1} / ${count}` : '';
  previous.disabled = index === 0;
  next.disabled = index === count - 1;
}

previous.addEventListener('click', () => showPage(activePage - 1));
next.addEventListener('click', () => showPage(activePage + 1));
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' && !previous.disabled) showPage(activePage - 1);
  if (event.key === 'ArrowRight' && !next.disabled) showPage(activePage + 1);
});

document.querySelector('#empty').hidden = projects.length > 0;
for (const project of projects) {
  const section = document.createElement('article');
  const heading = document.createElement('h3');
  const pages = document.createElement('div');
  heading.textContent = project.title;
  pages.className = 'pages';
  project.images.forEach((source, index) => {
    const link = document.createElement('a');
    const image = document.createElement('img');
    const caption = document.createElement('span');
    link.className = 'tile';
    link.href = source;
    image.src = source;
    image.loading = 'lazy';
    image.alt = project.title;
    caption.textContent = project.type === 'pdf' ? `Page ${index + 1}` : project.images.length > 1 ? `Design ${index + 1}` : 'View image';
    link.append(image, caption);
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      activeProject = project;
      showPage(index);
      dialog.showModal();
    });
    pages.append(link);
  });
  section.append(heading, pages);
  gallery.append(section);
}
