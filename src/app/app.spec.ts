import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should display the submitted form summary', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.clientDetails = 'Client A';
    fixture.componentInstance.orderDetails = 'Order 123';
    fixture.componentInstance.degree = 'Bachelor';
    fixture.componentInstance.studentId = 'ST001';
    fixture.componentInstance.firstName = 'Budi';
    fixture.componentInstance.lastName = 'Santoso';
    fixture.componentInstance.gender = 'Male';
    fixture.componentInstance.email = 'budi@example.com';
    fixture.componentInstance.termsAndConditions = 'Accepted';
    fixture.componentInstance.sendForm();
    fixture.detectChanges();

    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.summary-result pre')?.textContent).toContain(
      'Personal Details: Budi Santoso, Male, budi@example.com',
    );
  });
});
