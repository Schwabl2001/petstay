// src/data/mockUser.ts
// -----------------------------------------------
// Platzhalter für den "eingeloggten" User, solange
// es noch keine echte Authentifizierung gibt.
//
// Später ersetzen durch:
// const user = await apiGet<User>('/users/me')
// -----------------------------------------------

import type { User } from "../types/Index";

export const mockUser: User = {
  id: 'u1',
  name: 'Max Mustermann',
  email: 'mustermann@example.com',
  role: 'OWNER',
  status: 'ACTIVE'
}