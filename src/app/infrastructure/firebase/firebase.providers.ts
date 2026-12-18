import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { FirebaseApp, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { ReCaptchaV3Provider, initializeAppCheck, provideAppCheck } from '@angular/fire/app-check';
import { connectAuthEmulator, getAuth, provideAuth } from '@angular/fire/auth';
import {
  connectFirestoreEmulator,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  provideFirestore,
} from '@angular/fire/firestore';
import { connectStorageEmulator, getStorage, provideStorage } from '@angular/fire/storage';
import { environment } from '../../../environments/environment';
import { AuthRepository } from '../../core/auth';
import {
  AuditLogRepository,
  BookmarkRepository,
  CategoryRepository,
  CourseRepository,
  LessonRepository,
  ModuleRepository,
  ProblemRepository,
  ProgressRepository,
  QuizRepository,
  TopicRepository,
  UserProfileRepository,
  VisualizationRepository,
} from '../../core/repositories';
import { FirebaseAuditLogRepository } from '../repositories/firebase-audit-log.repository';
import { FirebaseAuthRepository } from '../repositories/firebase-auth.repository';
import { FirebaseBookmarkRepository } from '../repositories/firebase-bookmark.repository';
import { FirebaseCategoryRepository } from '../repositories/firebase-category.repository';
import { FirebaseCourseRepository } from '../repositories/firebase-course.repository';
import { FirebaseLessonRepository } from '../repositories/firebase-lesson.repository';
import { FirebaseModuleRepository } from '../repositories/firebase-module.repository';
import { FirebaseProblemRepository } from '../repositories/firebase-problem.repository';
import { FirebaseProgressRepository } from '../repositories/firebase-progress.repository';
import { FirebaseQuizRepository } from '../repositories/firebase-quiz.repository';
import { FirebaseTopicRepository } from '../repositories/firebase-topic.repository';
import { FirebaseUserProfileRepository } from '../repositories/firebase-user-profile.repository';
import { FirebaseVisualizationRepository } from '../repositories/firebase-visualization.repository';

export function provideAlgoVistaFirebase(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => {
      const auth = getAuth();
      if (environment.useFirebaseEmulators) {
        connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
      }
      return auth;
    }),
    provideFirestore((injector) => {
      const app = injector.get(FirebaseApp);
      let firestore;
      try {
        firestore = initializeFirestore(app, {
          localCache: persistentLocalCache({
            tabManager: persistentMultipleTabManager(),
          }),
        });
      } catch {
        firestore = getFirestore(app);
      }
      if (environment.useFirebaseEmulators) {
        connectFirestoreEmulator(firestore, '127.0.0.1', 8080);
      }
      return firestore;
    }),
    ...(environment.appCheckSiteKey
      ? [
          provideAppCheck((injector) => {
            const app = injector.get(FirebaseApp);
            return initializeAppCheck(app, {
              provider: new ReCaptchaV3Provider(environment.appCheckSiteKey!),
              isTokenAutoRefreshEnabled: true,
            });
          }),
        ]
      : []),
    provideStorage(() => {
      const storage = getStorage();
      if (environment.useFirebaseEmulators) {
        connectStorageEmulator(storage, '127.0.0.1', 9199);
      }
      return storage;
    }),
    { provide: AuthRepository, useClass: FirebaseAuthRepository },
    { provide: UserProfileRepository, useClass: FirebaseUserProfileRepository },
    { provide: CategoryRepository, useClass: FirebaseCategoryRepository },
    { provide: CourseRepository, useClass: FirebaseCourseRepository },
    { provide: ModuleRepository, useClass: FirebaseModuleRepository },
    { provide: TopicRepository, useClass: FirebaseTopicRepository },
    { provide: LessonRepository, useClass: FirebaseLessonRepository },
    { provide: VisualizationRepository, useClass: FirebaseVisualizationRepository },
    { provide: ProblemRepository, useClass: FirebaseProblemRepository },
    { provide: QuizRepository, useClass: FirebaseQuizRepository },
    { provide: ProgressRepository, useClass: FirebaseProgressRepository },
    { provide: BookmarkRepository, useClass: FirebaseBookmarkRepository },
    { provide: AuditLogRepository, useClass: FirebaseAuditLogRepository },
  ]);
}
