
import { Component } from '@angular/core';
import { LabelComponent } from '../../form/label/label.component';
import { CheckboxComponent } from '../../form/input/checkbox.component';
import { ButtonComponent } from '../../ui/button/button.component';
import { InputFieldComponent } from '../../form/input/input-field.component';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../../cors/services/auth/auth.service';

@Component({
  selector: 'app-signin-form',
  imports: [
    LabelComponent,
    CheckboxComponent,
    ButtonComponent,
    InputFieldComponent,
    RouterModule,
    FormsModule
  ],
  templateUrl: './signin-form.component.html',
  styles: ``
})
export class SigninFormComponent {

  showPassword = false;
  isChecked = false;

  email: any = '';
  password: any = '';

  constructor(private authService: AuthService, private router: Router) { }


  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSignIn() {
    const data = {
      email: this.email,
      password: this.password
    };

    this.authService.signIn(data).subscribe({
      next: (res: any) => {
        if (res?.token) {
          // ensure session stored
          this.router.navigate(['/admin']);
        }
      },
      error: (err) => {
        alert(err.error.message || 'Login failed');
      }
    });
  }

}
