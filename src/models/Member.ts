export class Member {
  public static readonly MAX_LOANS = 3;
  private activeLoans: Set<string> = new Set();
  private _memberId: string;

  constructor(
    memberId: string,
    private name: string,
    private email: string
  ) {
    this._memberId = memberId;
  }

  get memberId(): string {
    return this._memberId;
  }

  getName(): string {
    return this.name;
  }

  hasActiveLoan(itemId: string): boolean {
    return this.activeLoans.has(itemId);
  }

  addLoan(itemId: string): void {
    if (this.activeLoans.has(itemId)) {
      throw new Error("Item sudah dipinjam");
    }
    if (this.activeLoans.size >= Member.MAX_LOANS) {
      throw new Error("Telah mencapai batas pinjaman");
    }
    this.activeLoans.add(itemId);
  }

  removeLoan(itemId: string): void {
    if (!this.activeLoans.has(itemId)) {
      throw new Error("Loan not found");
    }
    this.activeLoans.delete(itemId);
  }
}