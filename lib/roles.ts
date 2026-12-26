// profiles.role: 0 = student, 1 = admin, 2 = superadmin.
//
// A superadmin can do everything an admin can, plus the superadmin-only parts: the Foundation profile
// tab on the admin student page and the Academy feedback reviews behind it (learner_reviews).
// Always check through these helpers, never `role === 1`, or superadmins lose admin access.

export const ROLE = { student: 0, admin: 1, superadmin: 2 } as const;

/** Admin or superadmin. */
export const isAdminRole = (role: number | null | undefined) => role === ROLE.admin || role === ROLE.superadmin;

export const isSuperAdminRole = (role: number | null | undefined) => role === ROLE.superadmin;
