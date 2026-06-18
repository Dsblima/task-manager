import { useEffect, useState } from 'react';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { TextArea } from '../shared/TextArea';

export function CardModal({
  open,
  initialValues,
  onClose,
  onSubmit,
}: {
  readonly open: boolean;
  readonly initialValues?: {
    readonly title: string;
    readonly description: string;
    readonly estimatedHours: number;
  };
  readonly onClose: () => void;
  readonly onSubmit: (values: {
    title: string;
    description: string;
    estimatedHours: number;
  }) => Promise<void>;
}): JSX.Element | null {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [estimatedHours, setEstimatedHours] = useState(initialValues?.estimatedHours ?? 0);

  useEffect(() => {
    if (open) {
      setTitle(initialValues?.title ?? '');
      setDescription(initialValues?.description ?? '');
      setEstimatedHours(initialValues?.estimatedHours ?? 0);
    }
  }, [open, initialValues]);

  if (!open) {
    return null;
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Card editor">
      <div className="modal__panel">
        <h3>Card details</h3>
        <label>
          Title
          <Input value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label>
          Description
          <TextArea value={description} onChange={(event) => setDescription(event.target.value)} rows={5} />
        </label>
        <label>
          Estimated hours
          <Input
            type="number"
            min="0"
            value={estimatedHours}
            onChange={(event) => setEstimatedHours(Number(event.target.value))}
          />
        </label>
        <div className="modal__actions">
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={async () => {
              await onSubmit({ title, description, estimatedHours });
            }}
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}

