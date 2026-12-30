import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { AdicionarAutor } from './adicionar-autor';

describe('AdicionarAutor', () => {
  let component: AdicionarAutor;
  let fixture: ComponentFixture<AdicionarAutor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdicionarAutor],
      imports: [ReactiveFormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(AdicionarAutor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
