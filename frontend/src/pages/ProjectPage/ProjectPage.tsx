import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProject, useProjects } from '../../hooks/useProjects';
import { useCards } from '../../hooks/useCards';
import { Board } from '../../components/board/Board';
import { SectionHeader } from '../../components/shared/SectionHeader';
import { Panel } from '../../components/shared/Panel';
import { CardModal } from '../../components/cards/CardModal';

export function ProjectPage(): JSX.Element {
  const { id = '' } = useParams();
  const { project, loading, refresh } = useProject(id);
  const { cards, createCard, changeStatus } = useCards();
  const { archiveProject } = useProjects();
  const [modalOpen, setModalOpen] = useState(false);

  const projectCards = useMemo(() => cards.filter((card) => card.projectId === id), [cards, id]);

  if (loading) {
    return <Panel>Loading project...</Panel>;
  }

  if (!project) {
    return <Panel>Project not found.</Panel>;
  }

  return (
    <div className="page-stack">
      <SectionHeader
        title={project?.name ?? 'Project'}
        description={project?.description ?? 'Project details'}
        action={
          <button type="button" className="button button--primary" onClick={() => setModalOpen(true)}>
            New card
          </button>
        }
      />
      <section className="grid grid--2">
        <Panel>
          <h3>Board</h3>
          <Board cards={projectCards} onMoveCard={changeStatus} />
        </Panel>
        <Panel>
          <h3>Members & metrics</h3>
          <p>Status: {project.status}</p>
          <button
            type="button"
            className="button button--secondary"
            onClick={async () => {
              await archiveProject(id);
              await refresh();
            }}
          >
            Archive project
          </button>
        </Panel>
      </section>
      <CardModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={async (values) => {
          await createCard({ ...values, projectId: id });
          setModalOpen(false);
        }}
      />
    </div>
  );
}
