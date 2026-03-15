import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  returnUrl = '';
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
      if (this.authService.isLoggedIn) {
          this.redirectBasedOnRole(this.authService.role);
      }
  }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required]], // using 'email' field name as it maps to 'accountId' in the backend DTO actually, wait... backend DTO uses 'accountId'
      password: ['', Validators.required]
    });
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  get f() { return this.loginForm.controls; }
  
  togglePasswordVisibility(): void {
      this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';

    const payload = {
        accountId: this.loginForm.value.email,
        password: this.loginForm.value.password
    };

    this.authService.login(payload).subscribe({
      next: (res) => {
        this.isLoading = false;
        if(this.returnUrl !== '/') {
            this.router.navigateByUrl(this.returnUrl);
        } else {
            this.redirectBasedOnRole(res.role);
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Invalid email or password. Please try again.';
      }
    });
  }

  private redirectBasedOnRole(role: string | null) {
      switch(role) {
          case 'ROLE_FARMER': this.router.navigate(['/farmer']); break;
          case 'ROLE_ADMIN': this.router.navigate(['/admin']); break;
          case 'ROLE_VENDOR': this.router.navigate(['/vendor']); break;
          default: this.router.navigate(['/']);
      }
  }
}
