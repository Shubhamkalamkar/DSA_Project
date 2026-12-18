import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { Category } from '../../core/models';
import { CategoryRepository } from '../../core/repositories';
import { CategoriesPage } from './categories.page';

describe('CategoriesPage', () => {
  it('renders published categories loaded from CategoryRepository', async () => {
    const mockCategories: Category[] = [
      {
        id: 'cat-dsa',
        name: 'Data Structures and Algorithms',
        slug: 'dsa',
        description: 'Problem solving and algorithms.',
        displayOrder: 1,
        status: 'published',
        createdAt: '2026-12-18T00:00:00.000Z',
        updatedAt: '2026-12-18T00:00:00.000Z',
      },
    ];

    await TestBed.configureTestingModule({
      imports: [CategoriesPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: CategoryRepository,
          useValue: {
            listCategories: () => of(mockCategories),
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(CategoriesPage);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Data Structures and Algorithms');
    expect(el.textContent).toContain('Problem solving and algorithms.');
  });
});
