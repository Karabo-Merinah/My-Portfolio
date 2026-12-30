export interface Technology {
  name: string
  image?: string
}

export interface Skill {
  category: string
  technologies: Technology[]
}