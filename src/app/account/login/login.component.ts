import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

// Login Auth
import { environment } from '../../../environments/environment';
// import { AuthenticationService } from '../../core/services/auth.service';
// import { AuthfakeauthenticationService } from '../../core/services/authfake.service';
// import { first } from 'rxjs/operators';
import { ToastService } from './toast-service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: false
})

/**
 * Login Component (Demo sin backend)
 */
export class LoginComponent implements OnInit {

  loginForm!: UntypedFormGroup;
  submitted = false;
  fieldTextType!: boolean;
  error = '';
  returnUrl!: string;
  year: number = new Date().getFullYear();

  constructor(
    private formBuilder: UntypedFormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    public toastService: ToastService
  ) {
    // Si ya hay sesión activa, redirige al home
    if (sessionStorage.getItem('currentUser')) {
      this.router.navigate(['/']);
    }
  }

  ngOnInit(): void {
    if (sessionStorage.getItem('currentUser')) {
      this.router.navigate(['/']);
    }

    // Formulario vacío: cualquier email + password válidos funcionarán
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  // getter para controles del formulario
  get f() { return this.loginForm.controls; }

  /**
   * Submit del formulario (modo demo)
   */
  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    const { email, password } = this.loginForm.value;

    // Usuario falso para simular login exitoso
    const mockUser = {
      id: 1,
      email,
      name: email.split('@')[0],
      role: 'User'
    };

    sessionStorage.setItem('toast', 'true');
    sessionStorage.setItem('currentUser', JSON.stringify(mockUser));
    sessionStorage.setItem('token', 'demo-' + Date.now());

    this.router.navigate([this.returnUrl || '/']);
  }

  /**
   * Mostrar/ocultar password
   */
  toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }

}
