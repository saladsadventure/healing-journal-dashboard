const form = document.getElementById('journalForm');
const entriesContainer = document.getElementById('entries');
const clearBtn = document.getElementById('clearBtn');
const dateInput = document.getElementById('entryDate');

const today = new Date();
const formattedDate = today.toISOString().split('T')[0];
dateInput.value = formattedDate;

function getEntries() {
  return JSON.parse(localStorage.getItem('groundingJournalEntries') || '[]');
}

function saveEntries(entries) {
  localStorage.setItem('groundingJournalEntries', JSON.stringify(entries));
}

function renderEntries() {
  const entries = getEntries();

  if (!entries.length) {
    entriesContainer.innerHTML = '<p class="empty">Your gentle archive will appear here.</p>';
    return;
  }

  entriesContainer.innerHTML = entries
    .slice()
    .reverse()
    .map((entry) => {
      return `
        <article class="entry">
          <div class="entry-date">${entry.date}</div>

          <p><strong>Gentle sentence</strong><br>${entry.gentleSentence}</p>

          <ul>
            ${entry.gratitudes
              .filter(Boolean)
              .map((item) => `<li>${item}</li>`)
              .join('')}
          </ul>

          <p style="margin-top:12px;"><strong>I survived today...</strong><br>${entry.survived}</p>

          <p style="margin-top:12px;"><strong>Dear future me...</strong><br>${entry.futureMe}</p>
        </article>
      `;
    })
    .join('');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const gentleSentence = document.getElementById('gentleSentence').value;
  const gratitudes = [...document.querySelectorAll('.gratitude')].map((i) => i.value);
  const survived = document.getElementById('survived').value;
  const futureMe = document.getElementById('futureMe').value;

  const checked = [...document.querySelectorAll('.checks input:checked')].map(
    (c) => c.value
  );

  const entry = {
    date: new Date(dateInput.value).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    gentleSentence,
    gratitudes,
    survived,
    futureMe,
    checked,
  };

  const entries = getEntries();
  entries.push(entry);
  saveEntries(entries);

  form.reset();
  dateInput.value = formattedDate;

  renderEntries();
});

clearBtn.addEventListener('click', () => {
  const confirmDelete = confirm('Clear all journal entries?');

  if (confirmDelete) {
    localStorage.removeItem('groundingJournalEntries');
    renderEntries();
  }
});

renderEntries();
