"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ExternalLink, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { FiGithub } from "react-icons/fi";
import Image from "next/image";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const ProjectClient = ({ project }: { project: any }) => {
  return (
    <div className="px-4 sm:px-6 md:px-10 py-6 max-w-5xl mx-auto">

      {/* Header */}
      <motion.div {...fadeUp} className="mt-24 sm:mt-28">
        <span className="inline-block text-sm font-medium text-gray-500 mb-3">
          {project.role}
        </span>
        <h1 className="font-semibold text-[32px] sm:text-[40px] md:text-[46px] leading-tight">
          {project.name}
        </h1>

        {/* Links */}
        <div className="mt-6 flex flex-wrap gap-3">
          {project.link && (
            <Link href={project.link} target="_blank">
              <Button className="!bg-black text-white">
                View Live Project <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )}
          {project.github && (
            <Link href={project.github} target="_blank">
              <Button variant="outline">
                View Source <FiGithub className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </motion.div>

      {/* Screenshot */}
      <motion.div {...fadeUp} className="mt-10">
        <Image
          src={`/img/${project.img}`}
          alt={`Screenshot of ${project.name}`}
          width={1200}
          height={700}
          className="rounded-lg w-full h-auto border"
          priority
        />
      </motion.div>

      {/* Overview */}
      <motion.div {...fadeUp} className="mt-14">
        <h2 className="font-semibold text-xl mb-4">Overview</h2>
        <div className="space-y-4 text-gray-700 leading-relaxed">
          {project.overview.map((text: string, index: number) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      </motion.div>

      {/* Key Features */}
      {project.features?.length > 0 && (
        <motion.div {...fadeUp} className="mt-14">
          <h2 className="font-semibold text-xl mb-4">Key Features</h2>
          <ul className="space-y-3">
            {project.features.map((feature: string, index: number) => (
              <li
                key={index}
                className="flex items-start gap-3 text-gray-700 bg-gray-50 border rounded-md p-4 leading-relaxed"
              >
                <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Tech Stack */}
      <motion.div {...fadeUp} className="mt-14 mb-16">
        <h2 className="font-semibold text-xl mb-4">Technologies Used</h2>
        <ul className="flex flex-wrap gap-2">
          {project.technologyUsed.map((tech: string) => (
            <li
              key={tech}
              className="px-3 py-2 rounded-md text-sm bg-green-100 text-green-700"
            >
              {tech}
            </li>
          ))}
        </ul>
      </motion.div>

    </div>
  );
};

export default ProjectClient;