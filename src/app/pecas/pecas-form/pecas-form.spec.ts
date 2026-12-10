import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PecasForm } from './pecas-form';

describe('PecasForm', () => {
  let component: PecasForm;
  let fixture: ComponentFixture<PecasForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PecasForm],
    }).compileComponents();

    fixture = TestBed.createComponent(PecasForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
