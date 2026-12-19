import { Routes } from '@angular/router';
import { authGuard, guestOnlyGuard, permissionGuard, roleGuard } from './core/guards';
import { ADMIN_PANEL_ROLES } from './core/permissions/permissions';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'auth/login',
    canActivate: [guestOnlyGuard],
    loadComponent: () => import('./features/auth/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'auth/register',
    canActivate: [guestOnlyGuard],
    loadComponent: () => import('./features/auth/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'auth/forgot-password',
    canActivate: [guestOnlyGuard],
    loadComponent: () =>
      import('./features/auth/forgot-password.page').then((m) => m.ForgotPasswordPage),
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/categories.page').then((m) => m.CategoriesPage),
  },
  {
    path: 'courses',
    loadComponent: () =>
      import('./features/courses/course-list.page').then((m) => m.CourseListPage),
  },
  {
    path: 'courses/:slug',
    loadComponent: () =>
      import('./features/courses/course-detail.page').then((m) => m.CourseDetailPage),
  },
  {
    path: 'courses/:slug/learn',
    loadComponent: () =>
      import('./features/lessons/lesson-player.page').then((m) => m.LessonPlayerPage),
  },
  {
    path: 'courses/:slug/learn/:lessonId',
    loadComponent: () =>
      import('./features/lessons/lesson-player.page').then((m) => m.LessonPlayerPage),
  },
  {
    path: 'visualizations',
    loadComponent: () =>
      import('./features/visualizations/visualizations.page').then(
        (m) => m.VisualizationsPage,
      ),
  },
  {
    path: 'visualizations/:id',
    loadComponent: () =>
      import('./features/visualizations/visualizations.page').then(
        (m) => m.VisualizationsPage,
      ),
  },
  {
    path: 'practice',
    loadComponent: () =>
      import('./features/practice/practice.page').then((m) => m.PracticePage),
  },
  {
    path: 'practice/problems/:slug',
    loadComponent: () =>
      import('./features/practice/problem-detail.page').then((m) => m.ProblemDetailPage),
  },
  {
    path: 'quizzes/:quizId',
    loadComponent: () =>
      import('./features/quizzes/quiz-player.page').then((m) => m.QuizPlayerPage),
  },
  {
    path: 'bookmarks',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/bookmarks/bookmarks.page').then((m) => m.BookmarksPage),
  },
  {
    path: 'progress',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/progress/progress.page').then((m) => m.LearningProgressPage),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/profile/profile.page').then((m) => m.ProfilePage),
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard(ADMIN_PANEL_ROLES)],
    loadComponent: () =>
      import('./admin/dashboard/admin-dashboard.page').then((m) => m.AdminDashboardPage),
  },
  {
    path: 'admin/categories',
    canActivate: [authGuard, roleGuard(ADMIN_PANEL_ROLES)],
    loadComponent: () =>
      import('./admin/categories/admin-categories.page').then((m) => m.AdminCategoriesPage),
  },
  {
    path: 'admin/courses',
    canActivate: [authGuard, roleGuard(ADMIN_PANEL_ROLES)],
    loadComponent: () =>
      import('./admin/courses/admin-courses.page').then((m) => m.AdminCoursesPage),
  },
  {
    path: 'admin/courses/:courseId',
    canActivate: [authGuard, roleGuard(ADMIN_PANEL_ROLES)],
    loadComponent: () =>
      import('./admin/courses/admin-course-editor.page').then(
        (m) => m.AdminCourseEditorPage,
      ),
  },
  {
    path: 'admin/visualizations',
    canActivate: [authGuard, roleGuard(ADMIN_PANEL_ROLES)],
    loadComponent: () =>
      import('./admin/visualizations/admin-visualizations.page').then(
        (m) => m.AdminVisualizationsPage,
      ),
  },
  {
    path: 'admin/problems',
    canActivate: [authGuard, roleGuard(ADMIN_PANEL_ROLES)],
    loadComponent: () =>
      import('./admin/problems/admin-problems.page').then(
        (m) => m.AdminProblemsPage,
      ),
  },
  {
    path: 'admin/audit-logs',
    canActivate: [authGuard, permissionGuard('audit:read')],
    loadComponent: () =>
      import('./admin/audit-logs/admin-audit-logs.page').then((m) => m.AdminAuditLogsPage),
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('./features/auth/unauthorized.page').then((m) => m.UnauthorizedPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
