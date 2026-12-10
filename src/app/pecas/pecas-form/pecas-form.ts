import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

// Angular Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

import { PecasService } from '../../services/pecas';

@Component({
  selector: 'app-pecas-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule
  ],
  templateUrl: './pecas-form.html',
  styleUrl: './pecas-form.css'
})
export class PecasFormComponent implements OnInit {

  form: FormGroup;
  isEditing = false;
  pecaId: number | null = null;

  // Categorias de peças para o select
  categorias: string[] = [
    'Transmissão',
    'Pneus',
    'Lubrificantes',
    'Ignição',
    'Freios',
    'Motor',
    'Elétrica',
    'Acessórios'
  ];

  constructor(
    private fb: FormBuilder,
    private pecasService: PecasService,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private router: Router
  ) {
    // Inicialização do formulário reativo com validações
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      marca: ['', [Validators.required]],
      categoria: ['', [Validators.required]],
      preco: [null, [Validators.required, Validators.min(0.01)]],
      quantidadeEstoque: [null, [Validators.required, Validators.min(0)]],
      descricao: ['', [Validators.maxLength(250)]]
    });
  }

  ngOnInit(): void {
    // Se receber um 'id' na rota, entra em modo de EDIÇÃO
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditing = true;
      this.pecaId = +idParam;
      this.carregarPeca(this.pecaId);
    }
  }

  carregarPeca(id: number): void {
    this.pecasService.getById(id).subscribe({
      next: (peca) => {
        this.form.patchValue(peca);
      },
      error: () => {
        this.snackBar.open('Erro ao carregar os dados da peça.', 'Fechar', { duration: 3000 });
        this.onCancel();
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const dadosPeca = this.form.value;

    if (this.isEditing && this.pecaId) {
      // Atualizar peça existente (PUT)
      this.pecasService.update(this.pecaId, dadosPeca).subscribe({
        next: () => {
          this.snackBar.open('Peça atualizada com sucesso!', '', { duration: 2500 });
          this.onCancel();
        },
        error: () => this.snackBar.open('Erro ao atualizar a peça.', 'Fechar', { duration: 3000 })
      });
    } else {
      // Cadastrar nova peça (POST)
      this.pecasService.create(dadosPeca).subscribe({
        next: () => {
          this.snackBar.open('Peça cadastrada com sucesso!', '', { duration: 2500 });
          this.onCancel();
        },
        error: () => this.snackBar.open('Erro ao cadastrar a peça.', 'Fechar', { duration: 3000 })
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/pecas']);
  }
}