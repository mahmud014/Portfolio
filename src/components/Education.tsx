'use client'

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { FaGraduationCap, FaCertificate, FaSchool } from "react-icons/fa"

interface Item {
  icon: React.ReactNode
  title: string
  place: string
  year: string
  description: string
}

const items: Item[] = [
  {
    icon: <FaGraduationCap className="text-secondary text-2xl" />,
    title: "B.Sc. in Computer Science & Engineering",
    place: "European University of Bangladesh",
    year: "2025",
    description:
      "Graduated with a focus on software development, databases and modern web technologies.",
  },
  {
    icon: <FaSchool className="text-secondary text-2xl" />,
    title: "Diploma in Computer Technology",
    place: "Tangail Polytechnic Institute",
    year: "2020",
    description:
      "Completed a four-year diploma in computer technology, covering programming, networking and hardware fundamentals.",
  },
  {
    icon: <FaCertificate className="text-secondary text-2xl" />,
    title: "Complete Web Development",
    place: "Programming Hero",
    year: "2025",
    description:
      "Certification in full-stack web development — React, Next.js, Node.js, Express.js and MongoDB, with real-world projects.",
  },
]

const Education: React.FC = () => {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="w-full max-w-7xl mx-auto py-20">
      <motion.div
        className="mb-14"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 bg-secondary/20 px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-secondary rounded-full" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Education & Certifications</span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
          My <span className="text-secondary">background</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item, index) => (
          <motion.div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border-2 border-transparent hover:border-secondary transition-all duration-300"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.5, delay: 0.15 * index }}
            whileHover={{ y: -8 }}
          >
            <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-5">
              {item.icon}
            </div>
            <span className="bg-secondary/20 text-secondary text-xs font-semibold px-3 py-1.5 rounded-full">
              {item.year}
            </span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-4 mb-1">{item.title}</h3>
            <p className="text-secondary font-semibold mb-3">{item.place}</p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Education
