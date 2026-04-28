import { LibraryItem } from "./LibraryItem.js";

export class DigitalBook extends LibraryItem {
  constructor(
    itemId: string,
    title: string,
    year: number,
    public author: string,
    public readonly fileUrl: string
  ) {
    super(itemId, title, year);
  }

  getCategory(): string { return "digital"; }
  getDescription(): string { return `Digital Book by ${this.author}, URL: ${this.fileUrl}`; }
}