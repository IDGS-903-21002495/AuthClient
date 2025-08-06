import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router'; // Asegúrate de importar Router
import { MatSnackBar } from '@angular/material/snack-bar'; // Asegúrate de importar MatSnackBar
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true, // Asumo que es un componente standalone
  imports: [MatInputModule, MatIconModule, ReactiveFormsModule, RouterLink], // Añade MatSnackBarModule si es standalone
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  authService = inject(Auth);
  router = inject(Router); // Inyecta el Router
  matSnackBar = inject(MatSnackBar); // Inyecta el MatSnackBar

  hide = true;
  form!: FormGroup;
  fb = inject(FormBuilder);

  login() {
    if (this.form.valid) {
      this.authService.login(this.form.value).subscribe({
        next: (response) => {
          // --- CORRECCIÓN/MEJORA AQUÍ ---
          if (response.isSuccess) {
            // Si el login es exitoso
            this.matSnackBar.open(response.message, 'Close', { 
              duration: 5000,
              horizontalPosition: 'center',
              verticalPosition: 'top', 
              panelClass: ['snackbar-success'] 
            });
            this.router.navigate(['/']); 
          } else {
            
            this.matSnackBar.open(response.message, 'Close', {
              duration: 5000,
              horizontalPosition: 'center',
              verticalPosition: 'top',
              panelClass: ['snackbar-error'] 
            });
          }
        },
        error: (error) => {
          const errorMessage = error.error?.message;
          this.matSnackBar.open(errorMessage, 'Close', {
            duration: 5000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
            panelClass: ['snackbar-error'] 
          });
        }
      });
    } 
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
}