export abstract class LibraryItem {
  private _itemId: string;
  constructor(
    itemId: string,
    protected title: string,
    protected year: number
  ) {
    this._itemId = itemId;
    if (new.target === LibraryItem) {
      throw new Error("Cannot instantiate abstract class LibraryItem");
    }
  }

  get itemId(): string {
    return this._itemId;
  }

  getTitle(): string {
    return this.title;
  }

  getYear(): number {
    return this.year;
  }

  abstract getCategory(): string;
  abstract getDescription(): string;

  toString(): string {
    return `[${this.getCategory()}] ${this.itemId} - ${this.title} (${this.year})`;
  }
}