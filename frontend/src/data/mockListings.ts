
// Später einfach ersetzen durch:
// const listings = await apiGet<Listing[]>('/listings')

import type { Listing } from "../types/Index";

export const mockListings: Listing[] = [
  {
    id: '1',
    ownerId: 'u1',
    tierart: 'Hund',
    rasse: 'Golden Retriever',
    charakterTags: ['verschmust', 'aktiv', 'verträglich'],
    startDate: '2026-07-10',
    endDate: '2026-07-17',
    ort: 'Wien, Donaustadt',
    status: 'OPEN'
  },
  {
    id: '2',
    ownerId: 'u2',
    tierart: 'Katze',
    rasse: 'Britisch Kurzhaar',
    charakterTags: ['ruhig', 'unabhängig'],
    startDate: '2026-07-05',
    endDate: '2026-07-08',
    ort: 'Wien, Mariahilf',
    status: 'OPEN'
  },
  {
    id: '3',
    ownerId: 'u3',
    tierart: 'Hund',
    rasse: 'Mischling',
    charakterTags: ['verspielt', 'familienfreundlich'],
    startDate: '2026-08-01',
    endDate: '2026-08-10',
    ort: 'Wien, Floridsdorf',
    status: 'OPEN'
  }
]