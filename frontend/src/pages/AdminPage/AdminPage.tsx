import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { usersService } from '../../services/users.service';
import { projectsService } from '../../services/projects.service';
import { adminService } from '../../services/admin.service';
import { UserAdminTable } from '../../components/profile/UserAdminTable';
import { ProjectAdminTable } from '../../components/projects/ProjectAdminTable';
import { Panel } from '../../components/shared/Panel';
import type { ProjectDto, UserDto } from '../../types/domain';

export function AdminPage(): JSX.Element {
  const { token } = useAuth();
  const [users, setUsers] = useState<readonly UserDto[]>([]);
  const [projects, setProjects] = useState<readonly ProjectDto[]>([]);

  async function refresh(): Promise<void> {
    if (!token) {
      return;
    }

    setUsers(await usersService.list(token));
    setProjects(await projectsService.list(token));
  }

  useEffect(() => {
    void refresh();
  }, [token]);

  if (!token) {
    return <Panel>Loading admin tools...</Panel>;
  }

  return (
    <div className="page-stack">
      <Panel>
        <h2>Project administration</h2>
        <ProjectAdminTable
          projects={projects}
          onArchive={async (id) => {
            await projectsService.archive(token, id);
            await refresh();
          }}
        />
      </Panel>
      <Panel>
        <h2>User administration</h2>
        <UserAdminTable
          users={users}
          onPromote={async (id) => {
            await adminService.promoteUser(token, id);
            await refresh();
          }}
          onRevoke={async (id) => {
            await adminService.revokeUser(token, id);
            await refresh();
          }}
          onDelete={async (id) => {
            await usersService.remove(token, id);
            await refresh();
          }}
        />
      </Panel>
    </div>
  );
}
