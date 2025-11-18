import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthSupabase } from '../../../interfaces/authentication.interface';
import { AuthService } from '../../data-access/auth.service';

@Component({
  selector: 'app-auth-sign-up.component',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './auth-sign-up.component.html'
})
export default class AuthSignUpComponent {
  private _formBuilder = inject(FormBuilder);
  private _authService = inject(AuthService);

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
      const {error, data} = await this._authService.signUp({
        email: email!,
        password: password!
      });
      alert("¡¡¡ se registro correctamente, por favor verifique su correo !!!");
      if(error) throw error;
    } catch (error) {
      alert(error);
    }
  }
}
