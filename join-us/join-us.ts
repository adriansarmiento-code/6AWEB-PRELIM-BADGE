import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface FormData {
  firstname: string;
  lastname: string;
  email: string;
  institution: string;
}

@Component({
  selector: 'app-join-us',
  imports: [FormsModule, CommonModule],
  templateUrl: './join-us.html',
  styleUrl: './join-us.css'
})
export class JoinUs {
  formData: FormData = {
    firstname: '',
    lastname: '',
    email: '',
    institution: ''
  };

  onSubmit() {
    console.log('Form submitted:', this.formData);
    alert(`Thank you for joining, ${this.formData.firstname} ${this.formData.lastname}!`);

  }

  resetForm() {
    this.formData = {
      firstname: '',
      lastname: '',
      email: '',
      institution: ''
    };
  }
}
