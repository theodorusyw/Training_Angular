import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  clientDetails = '';
  orderDetails = '';
  degree = '';
  studentId = '';
  firstName = '';
  lastName = '';
  gender = '';
  email = '';
  termsAndConditions = '';
  summaryText = '';

  sendForm() {
    this.summaryText = [
      `Client Details: ${this.clientDetails || '-'}`,
      `Order Details: ${this.orderDetails || '-'}`,
      `Academic Information: ${this.degree || '-'} (${this.studentId || '-'})`,
      `Personal Details: ${this.firstName || '-'} ${this.lastName || '-'}, ${this.gender || '-'}, ${this.email || '-'}`,
      `Terms and Conditions: ${this.termsAndConditions || '-'}`,
    ].join('\n');
  }

  clearForm() {
    this.clientDetails = '';
    this.orderDetails = '';
    this.degree = '';
    this.studentId = '';
    this.firstName = '';
    this.lastName = '';
    this.gender = '';
    this.email = '';
    this.termsAndConditions = '';
    this.summaryText = '';
  }
}
