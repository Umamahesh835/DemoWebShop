import { Page,Locator } from '@playwright/test';

export class ContextMenu{
    readonly page:Page;
    readonly Books:Locator;
    readonly Computers:Locator;
    readonly Electronics:Locator;
    readonly ApparelAndShoes:Locator;
    readonly DigitalDownloads:Locator;
    readonly Jewelry:Locator;
    readonly GiftCards:Locator;

    constructor(page:Page){
        this.page=page;
        this.Books= page.getByRole('link',{name:'Books'});
        this.Computers= page.getByRole('link',{name:'Computers'});
        this.Electronics = page.getByRole('link',{name:'Electronics'});
        this.ApparelAndShoes = page.getByRole('link',{name: 'Apparel & Shoes'});
        this.DigitalDownloads = page.getByRole('link',{name:'Digital downloads'});
        this.Jewelry = page.getByRole('link',{name:'Jewelry'});
        this.GiftCards = page.getByRole('link',{name:'Gift Cards'});
               

    }

    async clickBooks():Promise<void>{
        await this.Books.click();
    }
    async clickComputers():Promise<void>{
        await this.Computers.click();
    }
    async clickElectronics():Promise<void>{
        await this.Electronics.first().click();
    }
    async clickApparelAndShoes():Promise<void>{
        await this.ApparelAndShoes.click();
    }
    async clickDigitaldownloads():Promise<void>{
        await this.DigitalDownloads.click();
    }
    async clickJewelry():Promise<void>{
        await this.Jewelry.click();
    }
    async clickGiftCards():Promise<void>{
        await this.GiftCards.nth(1).click();
    }
}