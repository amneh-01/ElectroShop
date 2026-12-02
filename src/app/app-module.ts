import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Navbar } from './navbar/navbar';
import { ProductDetails } from './product-details/product-details';
import { ProductList } from './product-list/product-list';
import { ShoppingCart } from './shopping-cart/shopping-cart';
import { Home } from './home/home';
import { Notfound } from './notfound/notfound';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { AddProduct } from './add-product/add-product';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    Footer,
    Header,
    Navbar,
    ProductDetails,
    ProductList,
    ShoppingCart,
    Home,
    Notfound,
    Products,
    Categories,
    AddProduct,
  ],
  imports: [BrowserModule, AppRoutingModule , FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
