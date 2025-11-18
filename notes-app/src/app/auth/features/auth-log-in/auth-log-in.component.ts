import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthSupabase } from '../../../interfaces/authentication.interface';
import { AuthService } from '../../data-access/auth.service';

@Component({
  selector: 'app-auth-log-in.component',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './auth-log-in.component.html',
})
export default class AuthLogInComponent {
  private _formBuilder = inject(FormBuilder);
  private _authService = inject(AuthService);
  private _router = inject(Router);

  form = this._formBuilder.group<AuthSupabase>({
    email: this._formBuilder.control(null, [
      Validators.required,
      Validators.email
    ]),
    password: this._formBuilder.control(null, [
      Validators.required
    ])
  });

  async submit(){
    try {
      if(this.form.invalid) return;
      const { email, password } = this.form.value;
      const {error, data} = await this._authService.logIn({
        email: email!,
        password: password!
      });
      if(error) throw error;
      this._router.navigateByUrl('/notes');
    }catch (error) {
      alert(error);
    }
  }
}
