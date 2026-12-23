interface AuthUser {
  id: string;
  email: string;
  role: 'admin' | 'employee';
}

export function useAuth() {
  const { data: user, pending, error, refresh } =
    useFetch<AuthUser>('/api/auth/me', {
      key: 'auth-user',
    });

  const isAdmin = computed(
    () => user.value?.role === 'admin'
  );

  return {
    user,
    isAdmin,
    pending,
    error,
    refresh,
  };
}