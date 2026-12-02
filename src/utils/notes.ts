import { getCollection, type CollectionEntry } from 'astro:content'

export interface NoteGroup {
  dir: string
  label: string
  notes: { id: string; title: string }[]
}

/**
 * Get all notes, filtering out notes whose filenames start with _
 */
export async function getFilteredNotes() {
  const notes = await getCollection('notes')
  return notes.filter((note: CollectionEntry<'notes'>) => !note.id.startsWith('_'))
}

/**
 * Get all notes sorted by their path, so notes on the same topic stay together
 */
export async function getSortedFilteredNotes() {
  const notes = await getFilteredNotes()
  return notes.sort((a: CollectionEntry<'notes'>, b: CollectionEntry<'notes'>) => a.id.localeCompare(b.id))
}

/**
 * Group notes by the directory they live in, preserving the sorted note order
 */
export function groupNotesByDirectory(notes: CollectionEntry<'notes'>[]): NoteGroup[] {
  const groups = new Map<string, NoteGroup>()
  const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

  for (const note of notes) {
    const dir = note.id.split('/').slice(0, -1).join('/')
    const label = dir ? dir.split('/').map(capitalize).join(' / ') : '未分类'
    const group: NoteGroup = groups.get(dir) ?? { dir, label, notes: [] }

    group.notes.push({ id: note.id, title: note.data.title })
    groups.set(dir, group)
  }

  return Array.from(groups.values())
}
