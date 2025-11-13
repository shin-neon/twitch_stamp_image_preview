const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');

const previews = [
  document.getElementById('light-small1'),
  document.getElementById('dark-small1'),
  document.getElementById('light-small2'),
  document.getElementById('dark-small2'),
  document.getElementById('light-small3'),
  document.getElementById('dark-small3'),
  document.getElementById('light-large'),
  document.getElementById('dark-large')
];

// クリックでファイル選択
dropZone.addEventListener('click', () => fileInput.click());

// ドラッグオーバー
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});

// ドラッグ離脱
dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('dragover');
});

// ドロップ
dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) updatePreviews(file);
});

// ファイル選択
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file && file.type.startsWith('image/')) updatePreviews(file);
});

function updatePreviews(file) {
  const reader = new FileReader();
  reader.onload = (event) => {
    previews.forEach(img => img.src = event.target.result);
  };
  reader.readAsDataURL(file);
}
