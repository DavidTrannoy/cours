/**
 * Checklists interactives : les listes Markdown « - [ ] … » deviennent cochables.
 * L'état est mémorisé dans le navigateur de l'étudiant (localStorage), page par page.
 */
const KEY = 'checklists:' + location.pathname;

function init() {
	const boxes = document.querySelectorAll<HTMLInputElement>('.sl-markdown-content .task-list-item > input[type="checkbox"]');
	if (!boxes.length) return;
	let saved: Record<string, boolean> = {};
	try {
		saved = JSON.parse(localStorage.getItem(KEY) || '{}');
	} catch {}

	boxes.forEach((box, i) => {
		const li = box.closest('li')!;
		const id = String(i);
		box.disabled = false;
		if (id in saved) box.checked = saved[id];
		li.classList.toggle('is-done', box.checked);
		// Toute la ligne est cliquable.
		const label = document.createElement('label');
		label.className = 'task-label';
		while (box.nextSibling) label.appendChild(box.nextSibling);
		li.appendChild(label);
		label.prepend(box);
		box.addEventListener('change', () => {
			saved[id] = box.checked;
			li.classList.toggle('is-done', box.checked);
			localStorage.setItem(KEY, JSON.stringify(saved));
		});
	});
}

init();
