'use strict';

const field = document.getElementById('driver_note');
const status = document.getElementById('note_status');
const printedNote = document.getElementById('print_note');
const storageKey = 'wbp.practice.WBP-PRACTICE-0002.note';

function saveNote() {
  printedNote.textContent = field.value;
  try {
    sessionStorage.setItem(storageKey, field.value);
    if (sessionStorage.getItem(storageKey) !== field.value) {
      throw new Error('Note readback failed.');
    }
    status.textContent = 'Saved';
  } catch {
    status.textContent = 'This tab could not save your note.';
  }
}

try {
  const previous = sessionStorage.getItem(storageKey);
  if (previous !== null) {
    field.value = previous;
    printedNote.textContent = previous;
    status.textContent = 'Saved';
  }
} catch {
  status.textContent = 'This tab could not load your note.';
}

field.addEventListener('input', saveNote);
document.getElementById('note_form').addEventListener('submit', event => {
  event.preventDefault();
  saveNote();
});
