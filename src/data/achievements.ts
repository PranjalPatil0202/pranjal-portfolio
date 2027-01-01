import { Award, Trophy, Lightbulb, Binary } from 'lucide-react'
import type { Achievement } from './types'

export const achievements: Achievement[] = [
  { title: 'Samsung Innovation Campus', detail: 'Selected for the Samsung Innovation Campus Program.', icon: Award },
  { title: 'Samsung Hackathon', detail: 'Participated in the Samsung Hackathon.', icon: Trophy },
  { title: 'CraftVerse Hackathon', detail: 'Participated in the CraftVerse Hackathon.', icon: Lightbulb },
  {
    title: '160+ DSA problems',
    detail: 'Solved 160+ Data Structures and Algorithms problems on LeetCode.',
    icon: Binary,
    count: { to: 160, suffix: '+', label: 'LeetCode problems solved' },
  },
]
