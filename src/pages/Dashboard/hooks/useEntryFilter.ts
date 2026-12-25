import React from 'react'

import { FiArchive, FiEye, FiFileText, FiStar, FiTrash2, FiType, FiZap } from 'react-icons/fi'
import { PiExcludeDuotone } from 'react-icons/pi'
import { TbPrompt } from 'react-icons/tb'
import { BsJournalBookmark } from 'react-icons/bs'

import { getTags } from '../../../utils'
import { TagItem } from '../components/ExplorerSideBar'
import { IEntry } from './useEntries'
import { getSearchableNoteText, matchesNoteSearch } from '../utils/noteSearch'
import {
  AI_INSTRUCTIONS_TAG,
  AI_SKILLS_TAG,
  ARTIFACTS_TAG,
  isAIInstructionsTag,
  isAISkillsTag,
  isHarnessSessionTag,
} from '../utils/cardUtils'

export function useEntryFilter(entries: IEntry[]) {
  const [searchContent, setSearchContent] = React.useState('')
  const [fuzzySearchEnabled, setFuzzySearchEnabled] = React.useState(false)
  const [selectedTag, setSelectedTag] = React.useState('favorite')

  const systemTags: TagItem[] = React.useMemo(
    () => [
      { name: 'all', icon: FiEye, system: true, position: 'top' },
      { name: 'favorite', icon: FiStar, system: true, position: 'top' },
      { name: 'journal', icon: BsJournalBookmark, system: true, position: 'top' },
      { name: 'templates', icon: FiType, system: true, position: 'top' },
      { name: AI_INSTRUCTIONS_TAG, icon: TbPrompt, system: true, position: 'top' },
      { name: AI_SKILLS_TAG, icon: FiZap, system: true, position: 'top' },
      { name: ARTIFACTS_TAG, icon: FiFileText, system: true, position: 'top' },
      { name: 'other', icon: PiExcludeDuotone, system: true, position: 'top' },
      { name: 'archive', icon: FiArchive, system: true, position: 'bottom' },
      { name: 'trash', icon: FiTrash2, system: true, position: 'bottom' },
    ],
    []
  )

  const systemTagNames = React.useMemo(() => systemTags.map((tag) => tag.name), [systemTags])

  const availableTags = React.useMemo(
    () =>
      Array.from(new Set(entries.flatMap((entry) => getTags(entry.content))))
        // session tags are internal: they belong to the note, not to the collection list
        .filter(
          (tag) =>
            !systemTagNames.includes(tag) &&
            !isHarnessSessionTag(tag) &&
            !isAIInstructionsTag(tag) &&
            !isAISkillsTag(tag)
        )
        .sort(),
    [entries, systemTagNames]
  )

  const pickerTags = React.useMemo(
    () =>
      Array.from(new Set(['journal', 'templates', AI_INSTRUCTIONS_TAG, ...availableTags])).sort(),
    [availableTags]
  )

  const isEntryVisible = React.useCallback(
    (entry: IEntry) => {
      const tags = getTags(entry.content)
      const isTrashed = tags.includes('trash')
      const isArchived = tags.includes('archive')
      const isTemplate = tags.includes('templates')
      const isAIInstruction = tags.some(isAIInstructionsTag)
      const isAISkill = tags.some(isAISkillsTag)
      const isArtifact = tags.includes(ARTIFACTS_TAG)

      if (searchContent.trim() !== '') {
        return matchesNoteSearch(
          getSearchableNoteText(entry.content),
          searchContent,
          fuzzySearchEnabled
        )
      }

      if (selectedTag === 'all') {
        return !isTrashed && !isArchived
      }

      if (selectedTag === 'favorite') {
        return tags.includes('favorite') && !isTrashed && !isArchived
      }

      if (selectedTag === 'journal') {
        return tags.includes('journal') && !isTemplate && !isTrashed && !isArchived
      }

      if (selectedTag === 'templates') {
        return isTemplate && !isTrashed && !isArchived
      }

      if (selectedTag === AI_INSTRUCTIONS_TAG) {
        return isAIInstruction && !isTrashed && !isArchived
      }

      if (selectedTag === AI_SKILLS_TAG) {
        return isAISkill && !isTrashed && !isArchived
      }

      if (selectedTag === ARTIFACTS_TAG) {
        return isArtifact && !isTrashed && !isArchived
      }

      if (selectedTag === 'other') {
        return (
          !isTrashed &&
          !isArchived &&
          !isTemplate &&
          !isAIInstruction &&
          !isAISkill &&
          !isArtifact &&
          !tags.includes('journal')
        )
      }

      if (selectedTag === 'archive') {
        return isArchived && !isTrashed
      }

      if (selectedTag === 'trash') {
        return isTrashed
      }

      return (
        tags.includes(selectedTag) &&
        !isTrashed &&
        !isArchived &&
        !isTemplate &&
        !isAIInstruction &&
        !isAISkill &&
        !isArtifact
      )
    },
    [fuzzySearchEnabled, searchContent, selectedTag]
  )

  const visibleEntries = React.useMemo(
    () => entries.filter(isEntryVisible),
    [entries, isEntryVisible]
  )

  return {
    searchContent,
    setSearchContent,
    fuzzySearchEnabled,
    setFuzzySearchEnabled,

    selectedTag,
    setSelectedTag,

    systemTags,
    availableTags,
    pickerTags,

    visibleEntries,
    isEntryVisible,
  }
}
