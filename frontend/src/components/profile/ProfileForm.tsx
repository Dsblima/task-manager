import { useEffect, useState } from 'react';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';

export function ProfileForm({
  name,
  image,
  onSubmit,
}: {
  readonly name: string;
  readonly image: string | null;
  readonly onSubmit: (values: { name: string; image: string | null }) => Promise<void>;
}): JSX.Element {
  const [nextName, setNextName] = useState(name);
  const [nextImage, setNextImage] = useState(image ?? '');

  useEffect(() => {
    setNextName(name);
    setNextImage(image ?? '');
  }, [name, image]);

  return (
    <form
      className="form"
      onSubmit={async (event) => {
        event.preventDefault();
        await onSubmit({ name: nextName, image: nextImage.trim().length > 0 ? nextImage : null });
      }}
    >
      <label>
        Name
        <Input value={nextName} onChange={(event) => setNextName(event.target.value)} />
      </label>
      <label>
        Avatar URL
        <Input value={nextImage} onChange={(event) => setNextImage(event.target.value)} />
      </label>
      <Button type="submit">Save profile</Button>
    </form>
  );
}

