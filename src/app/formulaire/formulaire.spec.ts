import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Formulaire } from './formulaire';

describe('Formulaire', () => {
  let component: Formulaire;
  let fixture: ComponentFixture<Formulaire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Formulaire],
    }).compileComponents();

    fixture = TestBed.createComponent(Formulaire);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update nom model and email signal on user input', async () => {
    const nomInput: HTMLInputElement = fixture.nativeElement.querySelector('#nom');
    const emailInput: HTMLInputElement = fixture.nativeElement.querySelector('#email');

    nomInput.value = 'Alice';
    nomInput.dispatchEvent(new Event('input'));

    emailInput.value = 'alice@example.com';
    emailInput.dispatchEvent(new Event('input'));

    await fixture.whenStable();

    expect(component.nom()).toBe('Alice');
    expect(component.email()).toBe('alice@example.com');
  });
});
