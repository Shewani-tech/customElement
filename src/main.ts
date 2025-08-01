import { createCustomElement } from '@angular/elements';
import { AppComponent } from './app/app.component';
import { importProvidersFrom, inject } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { createApplication } from '@angular/platform-browser';

(async () => {
  const ELEMENT_TAG = 'custom-element';

  const app = await createApplication({
    providers: [importProvidersFrom(BrowserModule)],
  });

  const customEl = createCustomElement(AppComponent, {
    injector: app.injector,
  });

  customElements.define(ELEMENT_TAG, customEl);
})();
