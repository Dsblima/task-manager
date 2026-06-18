import type { DragEvent } from 'react';
import { Link } from 'react-router-dom';
import type { CardDto } from '../../types/domain';
import { Button } from '../shared/Button';
import { Badge } from '../shared/Badge';

export function CardTile({
  card,
  onMoveCard,
}: {
  readonly card: CardDto;
  readonly onMoveCard: (cardId: string, nextStatus: CardDto['status']) => void;
}): JSX.Element {
  function handleDragStart(event: DragEvent<HTMLElement>): void {
    event.dataTransfer.setData('text/card-id', card.id);
    event.dataTransfer.effectAllowed = 'move';
  }

  return (
    <article
      className="card-tile"
      draggable
      onDragStart={handleDragStart}
    >
      <Link to={`/cards/${card.id}`} className="card-tile__link" aria-label={`Open card ${card.title}`}>
        <strong>{card.title}</strong>
        <p>{card.description}</p>
      </Link>
      <footer>
        <Badge>{card.status.replaceAll('-', ' ')}</Badge>
        <span>{card.estimatedHours}h</span>
        <Button
          type="button"
          variant="tertiary"
          aria-label={`Move card ${card.title}`}
          onClick={() => {
            const next = card.status === 'done' ? 'selected' : 'in-progress';
            onMoveCard(card.id, next);
          }}
        >
          Move
        </Button>
      </footer>
    </article>
  );
}
