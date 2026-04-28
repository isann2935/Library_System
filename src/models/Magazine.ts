import { LibraryItem } from "./LibraryItem.js";
import { Borrowable } from "../interfaces/Borrowable.js";

export class Magazine extends LibraryItem implements Borrowable {
  private available: boolean = true;
  private borrowCount: number = 0;
  private _issueNumber: number;

  constructor(
    itemId: string,
    title: string,
    year: number,
    public publisher: string,
    issueNumber: number
  ) {
    super(itemId, title, year);
    this._issueNumber = issueNumber;
  }

  get issueNumber(): number {
    return this._issueNumber;
  }

  getCategory(): string { return "magazine"; }
  getDescription(): string { return `Magazine Issue ${this.issueNumber} by ${this.publisher}`; }

  isAvailable(): boolean { return this.available; }

  borrow(): boolean {
    if (this.isAvailable()) {
      this.available = false;
      this.borrowCount++;
      return true;
    }
    return false;
  }

  returnItem(): void {
    this.available = true;
  }

  getBorrowCount(): number { return this.borrowCount; }
}