import { useAuth } from './useAuth';

export function useProfile(): {
  readonly saveProfile: (input: { readonly name?: string; readonly image?: string | null }) => Promise<void>;
} {
  const { updateProfile } = useAuth();
  return {
    saveProfile: updateProfile,
  };
}

