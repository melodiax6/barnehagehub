import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { H3Event } from 'h3';

import { requireAuth } from '../server/utils/requireAuth';
import { requireAdmin } from '../server/utils/requireAdmin';

vi.mock('../server/utils/supabaseUser', () => ({
  getSupabaseUserClient: vi.fn(),
}));

import { getSupabaseUserClient } from '../server/utils/supabaseUser';

const event = {} as H3Event;

const user = {
  id: 'test-user-id',
  email: 'test@example.com',
};

const getUser = vi.fn();
const maybeSingle = vi.fn();
const eq = vi.fn();
const select = vi.fn();
const from = vi.fn();

const supabase = {
  auth: { getUser },
  from,
};

beforeEach(() => {
  vi.resetAllMocks();

  vi.mocked(getSupabaseUserClient).mockReturnValue(
    supabase as unknown as ReturnType<typeof getSupabaseUserClient>,
  );

  getUser.mockResolvedValue({
    data: { user },
    error: null,
  });

  from.mockReturnValue({ select });
  select.mockReturnValue({ eq });
  eq.mockReturnValue({ maybeSingle });

  maybeSingle.mockResolvedValue({
    data: { role: 'employee' },
    error: null,
  });
});

describe('requireAuth', () => {
  it('godtar autentisert bruker', async () => {
    const result = await requireAuth(event);

    expect(result.user).toEqual(user);
    expect(result.role).toBe('employee');
    expect(result.supabase).toBe(supabase);
  });

  it('henter profilen til riktig bruker', async () => {
    await requireAuth(event);

    expect(from).toHaveBeenCalledWith('profiles');
    expect(select).toHaveBeenCalledWith('role');
    expect(eq).toHaveBeenCalledWith('id', user.id);
  });

  it('avviser bruker uten aktiv sesjon', async () => {
    getUser.mockResolvedValue({
      data: { user: null },
      error: null,
    });

    await expect(requireAuth(event)).rejects.toMatchObject({
      statusCode: 401,
    });

    expect(from).not.toHaveBeenCalled();
  });

  it('avviser ugyldig autentisering', async () => {
    getUser.mockResolvedValue({
      data: { user: null },
      error: new Error('Invalid session'),
    });

    await expect(requireAuth(event)).rejects.toMatchObject({
      statusCode: 401,
    });
  });

  it('avviser bruker uten profil', async () => {
    maybeSingle.mockResolvedValue({
      data: null,
      error: null,
    });

    await expect(requireAuth(event)).rejects.toMatchObject({
      statusCode: 403,
    });
  });

  it('håndterer databasefeil', async () => {
    maybeSingle.mockResolvedValue({
      data: null,
      error: new Error('Database error'),
    });

    await expect(requireAuth(event)).rejects.toMatchObject({
      statusCode: 500,
    });
  });
});

describe('requireAdmin', () => {
  it('gir administrator tilgang', async () => {
    maybeSingle.mockResolvedValue({
      data: { role: 'admin' },
      error: null,
    });

    const result = await requireAdmin(event);

    expect(result.role).toBe('admin');
  });

  it('nekter ansatt administratortilgang', async () => {
    await expect(requireAdmin(event)).rejects.toMatchObject({
      statusCode: 403,
    });
  });

  it('nekter uautentisert bruker tilgang', async () => {
    getUser.mockResolvedValue({
      data: { user: null },
      error: null,
    });

    await expect(requireAdmin(event)).rejects.toMatchObject({
      statusCode: 401,
    });
  });

  it('avviser ukjent rolle', async () => {
    maybeSingle.mockResolvedValue({
      data: { role: 'unknown' },
      error: null,
    });

    await expect(requireAdmin(event)).rejects.toMatchObject({
      statusCode: 403,
    });
  });
});