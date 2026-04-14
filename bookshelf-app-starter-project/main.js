// Konstanta untuk kunci localStorage
const STORAGE_KEY = 'BOOKSHELF_APP_DATA';

// Array utama untuk menyimpan data buku
let books = [];

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
  const bookForm = document.getElementById('bookForm');
  const searchForm = document.getElementById('searchBook');
  const isCompleteCheckbox = document.getElementById('bookFormIsComplete');

  // Muat data dari localStorage
  if (typeof (Storage) !== 'undefined') {
    loadDataFromStorage();
  }

  // Listener untuk perubahan teks pada tombol submit berdasarkan checkbox
  isCompleteCheckbox.addEventListener('change', () => {
    const span = document.querySelector('#bookFormSubmit span');
    span.innerText = isCompleteCheckbox.checked ? 'Selesai dibaca' : 'Belum selesai dibaca';
  });

  // Listener untuk form tambah buku
  bookForm.addEventListener('submit', (event) => {
    event.preventDefault();
    addBook();
    bookForm.reset();
    // Kembalikan teks tombol ke default
    document.querySelector('#bookFormSubmit span').innerText = 'Belum selesai dibaca';
  });

  // Listener untuk form pencarian
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = document.getElementById('searchBookTitle').value.toLowerCase();
    renderBooks(query);
  });

  // Render awal
  renderBooks();
});

// Fungsi untuk menambah buku baru
function addBook() {
  const title = document.getElementById('bookFormTitle').value;
  const author = document.getElementById('bookFormAuthor').value;
  const year = Number(document.getElementById('bookFormYear').value); // Harus number
  const isComplete = document.getElementById('bookFormIsComplete').checked;

  const bookObject = {
    id: +new Date(), // Menggunakan timestamp sebagai ID unik
    title,
    author,
    year,
    isComplete,
  };

  books.push(bookObject);
  saveData();
  renderBooks();
}

// Fungsi untuk menyimpan ke localStorage
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

// Fungsi untuk memuat data dari localStorage
function loadDataFromStorage() {
  const serializedData = localStorage.getItem(STORAGE_KEY);
  if (serializedData !== null) {
    books = JSON.parse(serializedData);
  }
}

// Fungsi utama untuk merender daftar buku ke UI
function renderBooks(filterQuery = '') {
  const incompleteList = document.getElementById('incompleteBookList');
  const completeList = document.getElementById('completeBookList');

  // Kosongkan rak sebelum diisi ulang
  incompleteList.innerHTML = '';
  completeList.innerHTML = '';

  for (const book of books) {
    // Jika ada query pencarian, lewati buku yang tidak cocok dengan judul
    if (filterQuery && !book.title.toLowerCase().includes(filterQuery)) {
      continue;
    }

    const bookElement = createBookElement(book);
    if (book.isComplete) {
      completeList.append(bookElement);
    } else {
      incompleteList.append(bookElement);
    }
  }
}

// Fungsi untuk membuat elemen HTML buku sesuai template yang diminta
function createBookElement(book) {
  const container = document.createElement('div');
  container.setAttribute('data-bookid', book.id);
  container.setAttribute('data-testid', 'bookItem');

  const title = document.createElement('h3');
  title.setAttribute('data-testid', 'bookItemTitle');
  title.innerText = book.title;

  const author = document.createElement('p');
  author.setAttribute('data-testid', 'bookItemAuthor');
  author.innerText = `Penulis: ${book.author}`;

  const year = document.createElement('p');
  year.setAttribute('data-testid', 'bookItemYear');
  year.innerText = `Tahun: ${book.year}`;

  const buttonContainer = document.createElement('div');

  // Tombol Selesai/Belum Selesai
  const toggleBtn = document.createElement('button');
  toggleBtn.setAttribute('data-testid', 'bookItemIsCompleteButton');
  toggleBtn.innerText = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';
  toggleBtn.addEventListener('click', () => toggleBookStatus(book.id));

  // Tombol Hapus
  const deleteBtn = document.createElement('button');
  deleteBtn.setAttribute('data-testid', 'bookItemDeleteButton');
  deleteBtn.innerText = 'Hapus Buku';
  deleteBtn.addEventListener('click', () => deleteBook(book.id));

  // Tombol Edit (Opsional - kerangka sudah ada di HTML)
  const editBtn = document.createElement('button');
  editBtn.setAttribute('data-testid', 'bookItemEditButton');
  editBtn.innerText = 'Edit Buku';
  // Fitur edit bisa ditambahkan di sini jika dibutuhkan

  buttonContainer.append(toggleBtn, deleteBtn, editBtn);
  container.append(title, author, year, buttonContainer);

  return container;
}

// Fungsi untuk memindahkan buku antar rak
function toggleBookStatus(bookId) {
  const index = books.findIndex(b => b.id === bookId);
  if (index !== -1) {
    books[index].isComplete = !books[index].isComplete;
    saveData();
    renderBooks();
  }
}

// Fungsi untuk menghapus buku
function deleteBook(bookId) {
  const index = books.findIndex(b => b.id === bookId);
  if (index !== -1) {
    // Tambahkan konfirmasi agar lebih aman
    if (confirm('Apakah Anda yakin ingin menghapus buku ini?')) {
      books.splice(index, 1);
      saveData();
      renderBooks();
    }
  }
}
