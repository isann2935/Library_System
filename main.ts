import { Library, Book, Magazine, DigitalBook, Member } from "./src/index.js";

const lib = new Library("Perpustakaan UDINUS");

// Menambahkan Koleksi
const book1 = new Book("BK-001", "Clean Code", 2008, "Robert C. Martin", 3);
const mag1 = new Magazine("MG-001", "National Geographic", 2024, "NGS", 202);
const dig1 = new DigitalBook("DG-001", "TypeScript Deep Dive", 2019, "Basarat Ali", "url");

lib.addItem(book1);
lib.addItem(mag1);
lib.addItem(dig1);

// Mendaftarkan Anggota
const member1 = new Member("MB-001", "Andi Saputra", "andi@students.udinus.ac.id");
lib.registerMember(member1);

// Proses Peminjaman
console.log("=== MEMINJAM BUKU ===");
const loan = lib.borrowItem("MB-001", "BK-001");
console.log(`Berhasil pinjam! Loan ID: ${loan.loanId}`);
console.log(`Sisa stok buku 'Clean Code': ${book1.getAvailableCopies()}`);

// Memeriksa Laporan Singkat
console.log("\n=== RINGKASAN KATALOG ===");
const summary = lib.getCatalogSummary();
console.log(`Total koleksi: ${summary.total} item`);
summary.byCategory.forEach((count, category) => {
  console.log(`- Kategori ${category}: ${count} item`);
});

// Proses Pengembalian
console.log("\n=== MENGEMBALIKAN BUKU ===");
lib.returnItem("MB-001", "BK-001");
console.log(`Berhasil dikembalikan! Sisa stok buku: ${book1.getAvailableCopies()}`);