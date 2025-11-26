import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Estructuras } from './estructuras';

describe('Estructuras', () => {
  let component: Estructuras;
  let fixture: ComponentFixture<Estructuras>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Estructuras]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Estructuras);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
