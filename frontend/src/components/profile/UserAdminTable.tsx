import type { UserDto } from '../../types/domain';
import { Button } from '../shared/Button';

export function UserAdminTable({
  users,
  onPromote,
  onRevoke,
  onDelete,
}: {
  readonly users: readonly UserDto[];
  readonly onPromote: (id: string) => Promise<void>;
  readonly onRevoke: (id: string) => Promise<void>;
  readonly onDelete: (id: string) => Promise<void>;
}): JSX.Element {
  return (
    <div className="table">
      {users.map((user) => (
        <div key={user.id} className="table__row">
          <span>{user.name}</span>
          <span>{user.isAdmin ? 'Admin' : 'User'}</span>
          <div className="table__actions">
            <Button
              variant="secondary"
              type="button"
              aria-label={`Promote ${user.name}`}
              onClick={() => void onPromote(user.id)}
            >
              Promote
            </Button>
            <Button
              variant="secondary"
              type="button"
              aria-label={`Revoke admin access from ${user.name}`}
              onClick={() => void onRevoke(user.id)}
            >
              Revoke
            </Button>
            <Button
              variant="tertiary"
              type="button"
              aria-label={`Remove ${user.name}`}
              onClick={() => void onDelete(user.id)}
            >
              Remove
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
