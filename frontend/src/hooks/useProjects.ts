import { useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { projectsService } from '../services/projects.service';
import type { ProjectDto } from '../types/domain';

export function useProjects(): {
  readonly projects: readonly ProjectDto[];
  readonly loading: boolean;
  readonly refresh: () => Promise<void>;
  readonly createProject: (body: { name: string; description: string }) => Promise<void>;
  readonly updateProject: (id: string, body: Partial<{ name: string; description: string }>) => Promise<void>;
  readonly archiveProject: (id: string) => Promise<void>;
} {
  const { token } = useAuth();
  const [projects, setProjects] = useState<readonly ProjectDto[]>([]);
  const [loading, setLoading] = useState(true);

  async function refresh(): Promise<void> {
    if (!token) {
      setProjects([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const nextProjects = await projectsService.list(token);
    setProjects(nextProjects);
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, [token]);

  async function createProject(body: { name: string; description: string }): Promise<void> {
    if (!token) {
      return;
    }

    await projectsService.create(token, body);
    await refresh();
  }

  async function updateProject(id: string, body: Partial<{ name: string; description: string }>): Promise<void> {
    if (!token) {
      return;
    }

    await projectsService.update(token, id, body);
    await refresh();
  }

  async function archiveProject(id: string): Promise<void> {
    if (!token) {
      return;
    }

    await projectsService.archive(token, id);
    await refresh();
  }

  return { projects, loading, refresh, createProject, updateProject, archiveProject };
}

export function useProject(projectId: string | null): {
  readonly project: ProjectDto | null;
  readonly loading: boolean;
  readonly refresh: () => Promise<void>;
} {
  const { token } = useAuth();
  const [project, setProject] = useState<ProjectDto | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh(): Promise<void> {
    if (!token || !projectId) {
      setProject(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const nextProject = await projectsService.get(token, projectId);
    setProject(nextProject);
    setLoading(false);
  }

  useEffect(() => {
    void refresh();
  }, [token, projectId]);

  return { project, loading, refresh };
}

