import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { of } from 'rxjs';
import { AuthService } from '../../core/auth';
import { AdminCmsService } from '../services/admin-cms.service';
import { AdminCategoriesPage } from './admin-categories.page';

describe('AdminCategoriesPage', () => {
  const saveCategorySpy = vi.fn().mockResolvedValue({
    id: 'cat-1',
    name: 'System Design',
    slug: 'system-design',
  });

  beforeEach(async () => {
    saveCategorySpy.mockClear();
    await TestBed.configureTestingModule({
      imports: [AdminCategoriesPage],
      providers: [
        provideIonicAngular(),
        provideRouter([]),
        {
          provide: AuthService,
          useValue: { hasPermission: () => true },
        },
        {
          provide: AdminCmsService,
          useValue: {
            listAllCategories: () => of([]),
            saveCategory: saveCategorySpy,
            slugify: (s: string) => s.toLowerCase().replace(/\s+/g, '-'),
            createId: () => 'cat-new',
          },
        },
      ],
    }).compileComponents();
  });

  it('saves a new category through AdminCmsService', async () => {
    const fixture = TestBed.createComponent(AdminCategoriesPage);
    fixture.componentInstance.form.setValue({
      name: 'System Design',
      slug: 'system-design',
      description: 'Distributed systems',
      icon: 'layers-outline',
      displayOrder: 2,
      status: 'published',
    });

    await fixture.componentInstance.onSave();

    expect(saveCategorySpy).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'cat-new',
        name: 'System Design',
        slug: 'system-design',
        status: 'published',
      }),
    );
  });
});
