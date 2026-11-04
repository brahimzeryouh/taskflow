import { Component, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulaire',
  imports: [FormsModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.scss',
})
export class Formulaire {
  email = signal('');
  nom = model('');

  onEmailInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.email.set(input.value);
  }

  onSubmit() {
    console.log('Nom :', this.nom(), 'Email :', this.email());
  }
}
