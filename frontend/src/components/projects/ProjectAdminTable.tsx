import { Link } from 'react-router-dom';
import type { ProjectDto } from '../../types/domain';
import { Button } from '../shared/Button';

export function ProjectAdminTable({
  projects,
  onArchive,
}: {
  readonly projects: readonly ProjectDto[];
  readonly onArchive: (id: string) => Promise<void>;
}): JSX.Element {
  return (
    <div className="table">
      {projects.map((project) => (
        <div key={project.id} className="table__row">
          <Link to={`/projects/${project.id}`} aria-label={`Open project ${project.name}`}>
            {project.name}
          </Link>
          <span>{project.status}</span>
          <Button
            variant="secondary"
            type="button"
            aria-label={`Archive ${project.name}`}
            onClick={() => void onArchive(project.id)}
          >
            Archive
          </Button>
        </div>
      ))}
    </div>
  );
}
