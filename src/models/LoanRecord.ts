export class LoanRecord {
  private returned: boolean = false;
  public returnDate?: Date;

  constructor(
    public readonly loanId: string,
    public readonly memberId: string,
    public readonly itemId: string,
    public readonly borrowDate: Date = new Date()
  ) {}

  isReturned(): boolean { return this.returned; }

  markReturned(): void {
    if (this.returned) throw new Error("Item already returned");
    this.returned = true;
    this.returnDate = new Date();
  }

  getDaysOverdue(dueDays: number): number {
    const endDate = this.isReturned() && this.returnDate ? this.returnDate : new Date();
    const diffTime = endDate.getTime() - this.borrowDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const overdue = diffDays - dueDays;
    return overdue > 0 ? overdue : 0;
  }

  getFine(dueDays: number, finePerDay: number): number {
    return this.getDaysOverdue(dueDays) * finePerDay;
  }
}