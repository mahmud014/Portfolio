'use client'

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { FaBriefcase } from "react-icons/fa"

interface Job {
  role: string
  company: string
  location: string
  period: string
  description: string
}

const jobs: Job[] = [
  {
    role: "Customer Support Executive",
    company: "Digitavision Ltd",
    location: "Dhaka (Remote)",
    period: "Sep 2025 - Present",
    description:
      "Provide timely, professional support to customers via chat, email and phone. Resolve product and service issues, document recurring problems and coordinate with the team to improve the overall customer experience.",
  },
  {
    role: "Operation Lead",
    company: "Grow Business Solutions",
    location: "Dhaka (Hybrid)",
    period: "Apr 2025 - Present",
    description:
      "Lead day-to-day operations and a small support team. Assign tasks, track performance and make sure client projects and support tickets are delivered on time.",
  },
  {
    role: "Frontend Web Developer (Intern)",
    company: "Department of ICT",
    location: "Dhaka",
    period: "Jun 2025 - Sep 2025",
    description:
      "Built responsive, user-friendly web interfaces with HTML, CSS, JavaScript and React during a government ICT internship.",
  },
  {
    role: "Operation Manager",
    company: "Macsas IT Ltd",
    location: "Dhaka",
    period: "Jan 2024 - Mar 2025",
    description:
      "Managed daily operations, team coordination and client communication. Oversaw project timelines, service quality and reporting.",
  },
]

const Experience: React.FC = () => {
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
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Work Experience</span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
          Where I&apos;ve <span className="text-secondary">worked</span>
        </h2>
      </motion.div>

      <div className="relative ml-2 md:ml-6">
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-secondary/30" />
        <div className="space-y-8">
          {jobs.map((job, index) => (
            <motion.div
              key={index}
              className="relative pl-10 md:pl-14"
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
              transition={{ duration: 0.5, delay: 0.15 * index }}
            >
              <div className="absolute left-0 top-6 -translate-x-1/2 w-10 h-10 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                <FaBriefcase className="text-primary text-sm" />
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 shadow-xl border-2 border-transparent hover:border-secondary transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{job.role}</h3>
                  <span className="bg-secondary/20 text-secondary text-xs font-semibold px-3 py-1.5 rounded-full">
                    {job.period}
                  </span>
                </div>
                <p className="text-secondary font-semibold mb-3">
                  {job.company} <span className="text-gray-500 dark:text-gray-400 font-normal">· {job.location}</span>
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{job.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
