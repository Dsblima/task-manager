import { useAuth } from '../../hooks/useAuth';
import { useProfile } from '../../hooks/useProfile';
import { Panel } from '../../components/shared/Panel';
import { ProfileForm } from '../../components/profile/ProfileForm';

export function ProfilePage(): JSX.Element {
  const { user } = useAuth();
  const { saveProfile } = useProfile();

  if (!user) {
    return <Panel>Loading profile...</Panel>;
  }

  return (
    <div className="page-stack">
      <Panel>
        <h2>Profile</h2>
        <ProfileForm
          name={user.name}
          image={user.image}
          onSubmit={async (values) => {
            await saveProfile(values);
          }}
        />
      </Panel>
    </div>
  );
}

