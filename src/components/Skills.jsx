import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const skillsData = [
  {
    name: 'React',
    level: 90,
    color: '#61DAFB',
    description: 'Building interactive UIs with React, hooks, and modern patterns',
    icon: '⚛️',
  },
  {
    name: 'Node.js',
    level: 85,
    color: '#339933',
    description: 'Server-side JavaScript for scalable backend applications',
    icon: '🟢',
  },
  {
    name: 'MongoDB',
    level: 80,
    color: '#47A248',
    description: 'NoSQL database design and optimization',
    icon: '🍃',
  },
  {
    name: 'Express.js',
    level: 85,
    color: '#000000',
    description: 'RESTful API development and middleware integration',
    icon: '🚂',
  },
  {
    name: 'JavaScript',
    level: 90,
    color: '#F7DF1E',
    description: 'ES6+, async programming, and modern JavaScript',
    icon: '💛',
  },
  {
    name: 'TypeScript',
    level: 75,
    color: '#3178C6',
    description: 'Type-safe JavaScript for robust applications',
    icon: '🔷',
  },
  {
    name: 'SQL',
    level: 75,
    color: '#4479A1',
    description: 'Database design, queries, and optimization',
    icon: '🗄️',
  },
  {
    name: 'Git',
    level: 85,
    color: '#F05032',
    description: 'Version control and collaborative development',
    icon: '📝',
  },
  {
    name: 'Tailwind CSS',
    level: 90,
    color: '#06B6D4',
    description: 'Utility-first CSS for rapid UI development',
    icon: '🎨',
  },
  {
    name: 'UI/UX Design',
    level: 80,
    color: '#FF6B6B',
    description: 'User-centered design and prototyping',
    icon: '✨',
  },
  {
    name: 'Python',
    level: 70,
    color: '#3776AB',
    description: 'Scripting, automation, and data analysis',
    icon: '🐍',
  },
  {
    name: 'Java',
    level: 75,
    color: '#007396',
    description: 'Object-oriented programming and enterprise applications',
    icon: '☕',
  },
]

const SkillCard = ({ skill, index }) => {
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef(null)

  return (
    <motion.div
      ref={cardRef}
      className="relative group"
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        className="glass rounded-xl p-4 md:p-5 cursor-pointer transition-all duration-300 border border-white/5"
        whileHover={{
          scale: 1.05,
          rotateY: 5,
          rotateX: 5,
          borderColor: skill.color + '50',
        }}
        style={{
          boxShadow: isHovered ? `0 0 30px ${skill.color}30` : 'none',
        }}
      >
        {/* Skill Icon */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">{skill.icon}</span>
          <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
        </div>

        {/* Progress Bar */}
        <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: skill.color }}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
          />
        </div>

        {/* Level */}
        <div className="flex justify-between items-center text-sm">
          <span className="text-white/50">{skill.description}</span>
          <span
            className="font-mono font-bold"
            style={{ color: skill.color }}
          >
            {skill.level}%
          </span>
        </div>

        {/* Glow effect on hover */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 -z-10 rounded-xl blur-xl opacity-30"
            style={{ backgroundColor: skill.color }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
          />
        )}
      </motion.div>
    </motion.div>
  )
}

const Skills = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative min-h-screen py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life.
            Constantly learning and expanding my skillset.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
          style={{ perspective: '1000px' }}
        >
          {skillsData.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white/40 text-sm">
            + Always exploring new technologies and frameworks
          </p>
        </motion.div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-cyan-500/5 via-transparent to-transparent rounded-full" />
      </div>
    </section>
  )
}

export default Skills
