import { LibraryItem } from "../models/LibraryItem.js";
import { Member } from "../models/Member.js";
import { LoanRecord } from "../models/LoanRecord.js";
import { Borrowable } from "../interfaces/Borrowable.js";
import { CatalogSummary, MemberStats } from "../types/index.js";


// Type Guard untuk memastikan item dapat dipinjam
function isBorrowable(item: any): item is Borrowable {
  return typeof item.borrow === "function";
}

export class Library {
  private items: Map<string, LibraryItem> = new Map();
  private members: Map<string, Member> = new Map();
  private loans: LoanRecord[] = [];
  private loanCounter: number = 1;

  constructor(public name: string) {}

  // --- Manajemen Koleksi ---
  addItem(item: LibraryItem): void {
    if (this.items.has(item.itemId)) throw new Error(`Duplikat ID Item: ${item.itemId}`);
    this.items.set(item.itemId, item);
  }

  findItem(itemId: string): LibraryItem {
    const item = this.items.get(itemId);
    if (!item) throw new Error(`Item ${itemId} tidak ditemukan`);
    return item;
  }

  searchItems(keyword: string): LibraryItem[] {
    const lowerKw = keyword.toLowerCase();
    return Array.from(this.items.values()).filter(item =>
      item.getTitle().toLowerCase().includes(lowerKw)
    );
  }

  filterByCategory(category: string): LibraryItem[] {
    return Array.from(this.items.values()).filter(item => item.getCategory() === category);
  }

  sortByYear(descending: boolean = false): LibraryItem[] {
    return Array.from(this.items.values()).sort((a, b) =>
      descending ? b.getYear() - a.getYear() : a.getYear() - b.getYear()
    );
  }

  getCatalogSummary(): CatalogSummary {
    const byCategory = new Map<string, number>();
    for (const item of this.items.values()) {
      const cat = item.getCategory();
      byCategory.set(cat, (byCategory.get(cat) || 0) + 1);
    }
    return { total: this.items.size, byCategory };
  }

  // --- Manajemen Anggota ---
  registerMember(member: Member): void {
    if (this.members.has(member.memberId)) throw new Error(`Duplikat ID Member: ${member.memberId}`);
    this.members.set(member.memberId, member);
  }

  findMember(memberId: string): Member {
    const member = this.members.get(memberId);
    if (!member) throw new Error(`Member ${memberId} tidak ditemukan`);
    return member;
  }

  // --- Sistem Peminjaman ---
  borrowItem(memberId: string, itemId: string, customDate?: Date): LoanRecord {
    const member = this.findMember(memberId);
    const item = this.findItem(itemId);

    member.addLoan(itemId);

    try {
      if (item.getCategory() === "digital") {
        throw new Error("Buku digital tidak dapat dipinjam secara fisik");
      }

      if (!isBorrowable(item) || !item.isAvailable()) {
        throw new Error("Item tidak tersedia (stok habis)");
      }

      item.borrow();
    } catch (error) {
      member.removeLoan(itemId);
      throw error;
    }

    const loanId = `LN-${this.loanCounter.toString().padStart(4, "0")}`;
    this.loanCounter++;

    const record = new LoanRecord(loanId, memberId, itemId, customDate || new Date());
    this.loans.push(record);
    return record;
  }

  returnItem(memberId: string, itemId: string): void {
    const member = this.findMember(memberId);
    if (!member.hasActiveLoan(itemId)) {
      throw new Error("Member tidak memiliki pinjaman aktif untuk item ini");
    }

    const item = this.findItem(itemId);
    const activeLoan = this.loans.find(r => r.memberId === memberId && r.itemId === itemId && !r.isReturned());
    
    if (activeLoan) {
      activeLoan.markReturned();
    }

    if (isBorrowable(item)) {
      item.returnItem();
    }
    member.removeLoan(itemId);
  }

  // --- Laporan & Statistik ---
  getActiveLoans(): LoanRecord[] {
    return this.loans.filter(r => !r.isReturned());
  }

  getOverdueLoans(dueDays: number): LoanRecord[] {
    return this.getActiveLoans().filter(r => r.getDaysOverdue(dueDays) > 0);
  }

  getTotalFines(dueDays: number, finePerDay: number): number {
    return this.getActiveLoans().reduce((acc, loan) => acc + loan.getFine(dueDays, finePerDay), 0);
  }

  getMemberStats(memberId: string): MemberStats {
    this.findMember(memberId);
    const memberLoans = this.loans.filter(r => r.memberId === memberId);
    const activeLoansArr = memberLoans.filter(r => !r.isReturned());
    
    const totalFine = activeLoansArr.reduce((acc, loan) => acc + loan.getFine(7, 1000), 0);

    return {
      totalBorrowed: memberLoans.length,
      activeLoans: activeLoansArr.length,
      totalFine
    };
  }

  getMostBorrowedItems(n: number): LibraryItem[] {
    const borrowableItems = Array.from(this.items.values())
      .filter(i => i.getCategory() !== "digital" && isBorrowable(i));
    
    borrowableItems.sort((a, b) => (b as unknown as Borrowable).getBorrowCount() - (a as unknown as Borrowable).getBorrowCount());
    return borrowableItems.slice(0, n);
  }
}