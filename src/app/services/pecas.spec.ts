import { TestBed } from '@angular/core/testing';
import { Pecas } from './pecas';

describe('Pecas', () => {
  let service: Pecas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pecas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
