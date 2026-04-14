function fibonacci(n) {
  // Base case: jika n adalah 0 atau 1, kembalikan n
  if (n <= 1) {
    return n;
  }

  // Rekursi: menjumlahkan dua elemen sebelumnya
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Jangan hapus kode di bawah ini!
export default fibonacci;