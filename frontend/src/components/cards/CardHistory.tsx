import type { ActivityEntryDto } from '../../types/domain';

export function CardHistory({
  entries,
}: {
  readonly entries: readonly ActivityEntryDto[];
}): JSX.Element {
  return (
    <section className="panel">
      <h3>History</h3>
      <ul className="history-list">
        {entries.map((entry) => (
          <li key={entry.id} className="history-list__item">
            <strong>{entry.type.replaceAll('-', ' ')}</strong>
            <span>{new Date(entry.createdAt).toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

