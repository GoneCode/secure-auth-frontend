import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
    FormGroup,
    FormControl,
    ReactiveFormsModule,
    Validators,
    AbstractControl,
    ValidationErrors
} from '@angular/forms'


@Component({
  imports: [RouterLink,ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {

    registerForm = new FormGroup({

      name: new FormControl('',[
        Validators.required,
        Validators.minLength(3)
      ]),

      email: new FormControl('',[
        Validators.required,
        Validators.email
      ]),

      password: new FormControl('',[
         Validators.required,
         Validators.minLength(8)
      ]),

      confirmPassword: new FormControl('',[
        Validators.required
      ])
    },{
        validators: this.passwordMatchValidator
    });

    passwordMatchValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const password = control.get('password')?.value;

    const confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

  registerUser(): void {

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    console.log(this.registerForm.value);

  }


}
