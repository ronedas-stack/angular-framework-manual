import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AtrasSiguiente } from './atras-siguiente';

describe('AtrasSiguiente', () => {
  let component: AtrasSiguiente;
  let fixture: ComponentFixture<AtrasSiguiente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtrasSiguiente],
    }).compileComponents();

    fixture = TestBed.createComponent(AtrasSiguiente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
