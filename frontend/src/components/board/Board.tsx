import type { CardDto } from '../../types/domain';
import { BoardColumn } from './BoardColumn';
import { CardTile } from './CardTile';

const order: readonly CardDto['status'][] = [
  'created',
  'selected',
  'in-progress',
  'to-be-reviewed',
  'in-acceptance',
  'done',
];

const labels: Record<CardDto['status'], string> = {
  created: 'Created',
  selected: 'Selected',
  'in-progress': 'In Progress',
  'to-be-reviewed': 'To Be Reviewed',
  'in-acceptance': 'In Acceptance',
  done: 'Done',
};

export function Board({
  cards,
  onMoveCard,
}: {
  readonly cards: readonly CardDto[];
  readonly onMoveCard: (cardId: string, nextStatus: CardDto['status']) => void;
}): JSX.Element {
  return (
    <div className="board">
      {order.map((status) => {
        const columnCards = cards.filter((card) => card.status === status);

        return (
          <BoardColumn
            key={status}
            title={labels[status]}
            count={columnCards.length}
            onDropCard={(cardId) => onMoveCard(cardId, status)}
          >
            {columnCards.map((card) => (
              <CardTile key={card.id} card={card} onMoveCard={onMoveCard} />
            ))}
          </BoardColumn>
        );
      })}
    </div>
  );
}
