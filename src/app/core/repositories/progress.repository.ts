import { Observable } from 'rxjs';
import { UserEnrollment, UserProgress } from '../models';

export abstract class ProgressRepository {
  abstract listEnrollments(userId: string): Observable<UserEnrollment[]>;
  abstract enroll(userId: string, courseId: string): Promise<UserEnrollment>;
  abstract listCourseProgress(userId: string, courseId: string): Observable<UserProgress[]>;
  abstract markLessonProgress(progress: UserProgress): Promise<UserProgress>;
}
