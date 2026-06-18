import type { ReactNode, DragEvent } from 'react';

export function BoardColumn({
  title,
  count,
  onDropCard,
  children,
}: {
  readonly title: string;
  readonly count: number;
  readonly onDropCard: (cardId: string) => void;
  readonly children: ReactNode;
}): JSX.Element {
  function handleDrop(event: DragEvent<HTMLElement>): void {
    event.preventDefault();
    const cardId = event.dataTransfer.getData('text/card-id');
    if (cardId.length === 0) {
      return;
    }

    onDropCard(cardId);
  }

  return (
    <section
      className="board-column"
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      aria-label={title}
    >
      <header className="board-column__header">
        <h3>{title}</h3>
        <span>{count}</span>
      </header>
      <div className="board-column__body">{children}</div>
    </section>
  );
}
