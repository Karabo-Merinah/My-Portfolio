import type { Project } from '../types/Project'

export const projects: Project[] = [
  {
    id: 'terra-and-thyme',
    name: 'Terra & Thyme',
    description: 'Full-stack restaurant ordering application.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Express', 'PostgreSQL']
  },
  {
    id: 'wander-inn',
    name: 'Wander Inn',
    description: 'Full-stack hotel booking platform.',
    technologies: ['React', 'TypeScript', 'Express', 'PostgreSQL']
  },
  {
    id: 'shopit',
    name: 'ShopIt',
    description: 'Mobile shopping list application.',
    technologies: ['React Native', 'Redux Toolkit', 'AsyncStorage']
  }
]