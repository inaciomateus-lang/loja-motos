import { Component, OnInit } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { Observable, catchError, of } from 'rxjs';

// Angular Material Imports
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

// Importações com os nomes exatos de arquivos do seu projeto
import { Peca } from '../../models/peca';
import { PecasService } from '../../services/pecas';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-pecas-lista',
  standalone: true,
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    AsyncPipe,
    CurrencyPipe
  ],
  templateUrl: './pecas-lista.html',
  styleUrl: './pecas-lista.css'
})
export class PecasListaComponent implements OnInit {

  pecas$: Observable<Peca[]> | null = null;
  displayedColumns = ['nome', 'marca', 'categoria', 'preco', 'quantidadeEstoque', 'acoes'];

  constructor(
    private pecasService: PecasService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.carregarPecas();
  }

  carregarPecas(): void {
    this.pecas$ = this.pecasService.list().pipe(
      catchError(error => {
        this.onError('Erro ao carregar o estoque de peças.');
        return of([]);
      })
    );
  }

  onError(errorMessage: string): void {
    this.snackBar.open(errorMessage, 'Fechar', { duration: 3000 });
  }

  onAdd(): void {
    this.router.navigate(['new'], { relativeTo: this.route });
  }

  onEdit(id: number): void {
    this.router.navigate(['edit', id], { relativeTo: this.route });
  }

  onDelete(id: number): void {
    // Abertura do modal de confirmação do Angular Material (MatDialog)
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: 'Deseja realmente remover esta peça do estoque?'
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.pecasService.delete(id).subscribe({
          next: () => {
            this.snackBar.open('Peça removida com sucesso!', '', { duration: 2000 });
            this.carregarPecas();
          },
          error: () => this.onError('Erro ao tentar remover a peça.')
        });
      }
    });
  }
}