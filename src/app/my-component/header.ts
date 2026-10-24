import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
})
export class Header {
  title = 'TaskFlow';
  canDelete = false;
  rename() {
    this.title = 'Mes tâches';
  }
}


