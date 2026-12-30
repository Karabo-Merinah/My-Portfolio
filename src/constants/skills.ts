import type { Skill } from '../types/Skill'

export const skills: Skill[] = [
    {
        category: 'Programming languages',
        technologies: [
            { name: 'Java', image: '/images/skills/java-original.svg' },
            { name: 'JavaScript', image: '/images/skills/javascript-original.svg' },
            { name: 'Kotlin', image: '/images/skills/kotlin-original.svg' },
            { name: 'Python', image: '/images/skills/python-original.svg' },
            { name: 'TypeScript', image: '/images/skills/typescript-original.svg' },
        ]
    },
    {
        category: 'Frontend & mobile',
        technologies: [
            { name: 'React', image: '/images/skills/react-original.svg' },
            { name: 'React Native', image: '/images/skills/reactnative-original.svg' },
            { name: 'Expo', image: '/images/skills/expo-original.svg' },
            { name: 'HTML', image: '/images/skills/html5-original.svg' },
            { name: 'CSS', image: '/images/skills/css-original.svg' },
            { name: 'Redux Toolkit', image: '/images/skills/redux-original.svg' }
        ]
    },
    {
        category: 'Backend development',
        technologies: [
            { name: 'Node.js', image: '/images/skills/nodejs-original.svg' },
            { name: 'Express' },
            { name: 'REST APIs' }
        ]
    },
    {
        category: 'Databases',
        technologies: [
            { name: 'PostgreSQL', image: '/images/skills/postgresql-original.svg' },
            { name: 'MySQL', image: '/images/skills/mysql-original.svg' }
        ]
    },
    {
        category: 'Development & design tools',
        technologies: [
            { name: 'Git' },
            { name: 'GitHub', image: '/images/skills/github-original.svg' },
            { name: 'Postman', image: '/images/skills/postman-original.svg' },
            { name: 'Figma', image: '/images/skills/figma-original.svg' },
            { name: 'VS Code' },
            { name: 'NetBeans', image: '/images/skills/netbeans-original.svg' },
            { name: 'Linux', image: '/images/skills/linux-original.svg' }
        ]
    }
]