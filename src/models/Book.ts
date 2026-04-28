import { LibraryItem } from "./LibraryItem.js";
import { Borrowable } from "../interfaces/Borrowable.js";

export class Book extends LibraryItem implements Borrowable {
  private availableCopies: number;
  private borrowCount: number = 0;

  constructor(
    itemId: string,
    title: string,
    year: number,
    public author: string,
    private totalCopies: number
  ) {
    super(itemId, title, year);
    this.availableCopies = totalCopies;
  }

  getCategory(): string { return "book"; }
  getDescription(): string { return `Book by ${this.author}`; }

  isAvailable(): boolean { return this.availableCopies > 0; }
  getAvailableCopies(): number { return this.availableCopies; }

  borrow(): boolean {
    if (this.isAvailable()) {
      this.availableCopies--;
      this.borrowCount++;
      return true;
    }
    return false;
  }

  returnItem(): void {
    if (this.availableCopies < this.totalCopies) {
      this.availableCopies++;
    }
  }

  getBorrowCount(): number { return this.borrowCount; }
}