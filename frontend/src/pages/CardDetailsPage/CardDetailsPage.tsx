import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCard } from '../../hooks/useCards';
import { useAuth } from '../../hooks/useAuth';
import { cardsService } from '../../services/cards.service';
import { CardHistory } from '../../components/cards/CardHistory';
import { Panel } from '../../components/shared/Panel';
import { Button } from '../../components/shared/Button';
import { Input } from '../../components/shared/Input';
import { TextArea } from '../../components/shared/TextArea';
import { Badge } from '../../components/shared/Badge';

export function CardDetailsPage(): JSX.Element {
  const { id = '' } = useParams();
  const { token } = useAuth();
  const { card, refresh } = useCard(id);
  const [comment, setComment] = useState('');

  if (!card) {
    return <Panel>Loading card...</Panel>;
  }

  return (
    <div className="page-stack">
      <Panel>
        <h2>{card.title}</h2>
        <p>{card.description}</p>
        <Badge>{card.status.replaceAll('-', ' ')}</Badge>
        <div className="form">
          <label>
            Change status
            <select
              className="input"
              value={card.status}
              onChange={async (event) => {
                if (!token) return;
                await cardsService.changeStatus(token, card.id, { status: event.target.value });
                await refresh();
              }}
            >
              <option value="created">Created</option>
              <option value="selected">Selected</option>
              <option value="in-progress">In Progress</option>
              <option value="to-be-reviewed">To Be Reviewed</option>
              <option value="in-acceptance">In Acceptance</option>
              <option value="done">Done</option>
            </select>
          </label>
          <label>
            Add comment
            <TextArea value={comment} onChange={(event) => setComment(event.target.value)} rows={4} />
          </label>
          <Button
            type="button"
            onClick={async () => {
              if (!token || comment.trim().length === 0) return;
              await cardsService.addComment(token, card.id, { body: comment });
              setComment('');
              await refresh();
            }}
          >
            Comment
          </Button>
        </div>
      </Panel>
      <CardHistory entries={card.activityHistory} />
    </div>
  );
}

