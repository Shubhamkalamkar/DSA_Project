import { Observable } from 'rxjs';
import { CodingProblem, ContentStatus } from '../models';

export abstract class ProblemRepository {
  abstract listProblems(status?: ContentStatus): Observable<CodingProblem[]>;
  abstract getBySlug(slug: string): Observable<CodingProblem | null>;
  abstract getById(id: string): Observable<CodingProblem | null>;
  abstract save(problem: CodingProblem): Promise<CodingProblem>;
}
