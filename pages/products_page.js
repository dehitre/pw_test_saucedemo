export class ProductPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.addButtons = page.getByRole('button', { name: 'Add to cart' });
    this.removeButtons = page.getByRole('button', { name: 'Remove' });
    this.productTitle = page.getByTestId('inventory-item-name');
  }

  async clickAllAdd(c){
    for (let i = 0; i < c; i++) {
      await this.addButtons.first().click();
    }
  }

  async clickAllRemove(c){
    for (let i = 0; i < c; i++) {
      await this.removeButtons.first().click();
    }
  }


}