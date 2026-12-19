import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { CourseCatalogService, PopulatedCategory } from '../../core/services/course-catalog.service';
import { CategoriesPage } from './categories.page';

describe('CategoriesPage', () => {
  it('renders populated categories with course counts loaded from CourseCatalogService', async () => {
    const mockEntries: PopulatedCategory[] = [
      {
        courseCount: 2,
        category: {
          id: 'cat-dsa',
          name: 'Data Structures and Algorithms',
          slug: 'dsa',
          description: 'Problem solving and algorithms.',
          icon: 'git-network-outline',
          displayOrder: 1,
          status: 'published',
          createdAt: '2026-12-18T00:00:00.000Z',
          updatedAt: '2026-12-18T00:00:00.000Z',
        },
      },
    ];

    await TestBed.configureTestingModule({
      imports: [CategoriesPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: CourseCatalogService,
          useValue: {
            listPopulatedCategories: () => of(mockEntries),
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(CategoriesPage);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Data Structures and Algorithms');
    expect(el.textContent).toContain('Problem solving and algorithms.');
    expect(el.textContent).toContain('2 courses');
  });
});
