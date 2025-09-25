import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skill, Experience } from '@/types'

const skills: Skill[] = [
  { name: 'TypeScript', level: 'Expert', category: 'Frontend' },
  { name: 'React', level: 'Expert', category: 'Frontend' },
  { name: 'Next.js', level: 'Advanced', category: 'Frontend' },
  { name: 'Node.js', level: 'Advanced', category: 'Backend' },
  { name: 'Python', level: 'Advanced', category: 'Backend' },
  { name: 'SQL', level: 'Advanced', category: 'Database' },
  { name: 'PostgreSQL', level: 'Advanced', category: 'Database' },
  { name: 'Prisma', level: 'Advanced', category: 'Database' },
  { name: 'Data Visualization', level: 'Intermediate', category: 'Tools' },
  { name: 'Git', level: 'Advanced', category: 'Tools' },
  { name: 'Docker', level: 'Intermediate', category: 'DevOps' },
  { name: 'Vercel', level: 'Advanced', category: 'DevOps' },
]

const experience: Experience[] = [
  {
    title: 'Software Engineer Intern',
    company: 'VelocityX',
    duration: '2023 - Present',
    description: 'Developed full-stack applications using React, Node.js, and PostgreSQL. Contributed to team projects and learned modern development practices.',
    current: true
  },
  {
    title: 'Automation Developer',
    company: 'Botflow',
    duration: '2022 - 2023',
    description: 'Built automation workflows and data processing pipelines using Python and various APIs. Improved efficiency by 40% through automation.',
  },
  {
    title: 'Project Lead',
    company: 'SimpleOS Project',
    duration: '2021 - 2022',
    description: 'Led development of a custom operating system kernel using C and assembly. Managed team of 3 developers and delivered MVP on schedule.',
  },
  {
    title: 'Full-Stack Developer',
    company: 'Car Inventory App',
    duration: '2021',
    description: 'Developed a web application for managing car inventory with React frontend and Node.js backend. Integrated with third-party APIs for vehicle data.',
  }
]

const getLevelColor = (level: string) => {
  switch (level) {
    case 'Expert': return 'bg-green-100 text-green-800'
    case 'Advanced': return 'bg-blue-100 text-blue-800'
    case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
    case 'Beginner': return 'bg-gray-100 text-gray-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Frontend': return '🎨'
    case 'Backend': return '⚙️'
    case 'Database': return '🗄️'
    case 'DevOps': return '🚀'
    case 'Tools': return '🛠️'
    default: return '💻'
  }
}

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate developer with a love for creating innovative solutions and 
            building meaningful applications that make a difference.
          </p>
        </div>

        {/* Bio Section */}
        <div className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">My Story</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <p className="text-lg text-gray-600 mb-4">
                  I&apos;m a passionate full-stack developer with a strong foundation in software engineering 
                  and data science. My journey began with curiosity about how things work, which led me 
                  to explore programming and eventually specialize in creating comprehensive digital solutions.
                </p>
                <p className="text-lg text-gray-600 mb-4">
                  With experience ranging from automation development at Botflow to leading projects 
                  like SimpleOS, I&apos;ve developed a versatile skill set that spans frontend and backend 
                  technologies. I&apos;m particularly drawn to clean, efficient code and user-centered design.
                </p>
                <p className="text-lg text-gray-600">
                  Currently, I&apos;m expanding my expertise through an internship at VelocityX, where I&apos;m 
                  working on cutting-edge projects and continuously learning new technologies. I believe 
                  in the power of technology to solve real-world problems and am committed to building 
                  applications that make a positive impact.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Skills Section */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Skills</h2>
            <div className="space-y-4">
              {['Frontend', 'Backend', 'Database', 'DevOps', 'Tools'].map((category) => (
                <Card key={category}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      {getCategoryIcon(category)} {category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {skills
                        .filter(skill => skill.category === category)
                        .map((skill) => (
                          <div key={skill.name} className="flex flex-col items-center">
                            <span className="text-sm font-medium text-gray-900 mb-1">
                              {skill.name}
                            </span>
                            <Badge className={getLevelColor(skill.level)}>
                              {skill.level}
                            </Badge>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Experience</h2>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{exp.title}</CardTitle>
                        <CardDescription className="text-base font-medium">
                          {exp.company}
                        </CardDescription>
                      </div>
                      <Badge variant={exp.current ? 'default' : 'outline'}>
                        {exp.current ? 'Current' : exp.duration}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{exp.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
