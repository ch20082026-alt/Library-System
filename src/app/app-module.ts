import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';
import { GerenciamentoModule } from './gerenciamento/gerenciamento-module';


@NgModule({
  declarations: [App],
  imports: [BrowserModule, AppRoutingModule, GerenciamentoModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
