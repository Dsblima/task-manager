import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCards } from '../../hooks/useCards';
import { useProjects } from '../../hooks/useProjects';
import { Panel } from '../../components/shared/Panel';
import { SectionHeader } from '../../components/shared/SectionHeader';
import { EmptyState } from '../../components/shared/EmptyState';

export function DashboardPage(): JSX.Element {
  const { user } = useAuth();
  const { projects, loading: projectsLoading } = useProjects();
  const { cards, loading: cardsLoading } = useCards();
  const assignedCards = user ? cards.filter((card) => card.assignedTo === user.id) : [];

  return (
    <div className="page-stack">
      <SectionHeader title="Dashboard" description="Recent projects and assigned tasks." />
      <section className="grid grid--2">
        <Panel>
          <h3>Recent projects</h3>
          {projectsLoading ? <p>Loading...</p> : null}
          {!projectsLoading && projects.length === 0 ? (
            <EmptyState title="No projects yet" description="Create a project from the admin area." />
          ) : (
            <ul className="list">
              {projects.map((project) => (
                <li key={project.id}>
                  <Link to={`/projects/${project.id}`}>{project.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel>
          <h3>Assigned tasks</h3>
          {cardsLoading ? <p>Loading...</p> : null}
          {!cardsLoading && assignedCards.length === 0 ? (
            <EmptyState title="No assigned tasks" description="Tasks assigned to you will appear here." />
          ) : (
            <ul className="list">
              {assignedCards.slice(0, 5).map((card) => (
                <li key={card.id}>
                  <Link to={`/cards/${card.id}`}>{card.title}</Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </section>
    </div>
  );
}
