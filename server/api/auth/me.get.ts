import { requireAuth } from '../../utils/requireAuth';

export default defineEventHandler(async (event) => {
  const { user, role } = await requireAuth(event);

  return {
    id: user.id,
    email: user.email,
    role,
  };
});