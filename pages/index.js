import Layout from '../components/Layout';
import ParticleBackground from '../components/ParticleBackground';
import CodeBlock from '../components/CodeBlock';
import AwardCard from '../components/AwardCard';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight, FaBriefcase, FaLaptopCode, FaUserAlt, FaAward } from 'react-icons/fa';

const MotionLink = motion(Link);

const codeSnippet = `// Mohaimen Khan
const focus = [
  'Harbor & real-world Windows agent benchmarks',
  'LLM-as-judge, privacy & anti-cheating graders',
  'Multi-agent trajectory & token telemetry'
];

const recentWork = {
  team: 'GitHub Applied Sciences & Model Evals',
  platform: 'GitHub Copilot (150M+ developers)',
  scale: '300K+ runs & 10M+ evals/month'
};`;

const highlights = [
  {
    title: 'GitHub Copilot Evaluation Platform',
    description: 'Cross-platform grading and run orchestration supporting 300K+ submitted runs and 10M+ task evaluations per month, powering releases like GitHub Copilot Evals and MAI Code 2.',
  },
  {
    title: 'Windows Agent Benchmarks (Harbor)',
    description: 'Harbor-native benchmark of 58 real-world Windows tasks grading VS Code Copilot, Copilot CLI, and Copilot App, generating 2,600+ automated full-run reports monthly.',
  },
  {
    title: 'Semantic Code Context (Patent Pending)',
    description: 'Symbol-graph and token-efficient code-skeleton retrieval for Visual Studio that lifted Copilot accuracy from 31.9% to 44.0% with zero hallucinations.',
  },
];

const awards = [
  {
    title: "AI-based code generation using a dynamically constructed symbol graph and code skeletons",
    description: "Constructs token-efficient code skeletons from a dynamic symbol graph so LLMs answer repository-level questions with fewer hallucinations (Microsoft).",
    url: "https://patents.google.com/patent/EP4647896A1/en",
    year: "EP 4647896 A1 · 2025",
    status: "Published Application · Pending"
  },
  {
    title: "System and method for electronic rental platform",
    description: "Automates tenant verification, lease workflows, and electronic rent management for residential properties (Royal Bank of Canada).",
    url: "https://patents.google.com/patent/CA3090161A1/en",
    year: "CA 3090161 A1 · 2021",
    status: "Published Application · Pending"
  }
];

export default function Home() {
  return (
    <Layout>
      <div className="relative min-h-screen">
        <ParticleBackground />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <motion.div 
              className="lg:w-1/2 mb-10 lg:mb-0"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-4">
                <span className="block">Hi, I'm</span> 
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-code-blue to-code-purple">
                  Mohaimen Khan
                </span>
              </h1>
              
              <div className="text-xl md:text-2xl text-gray-300 mb-6 font-mono">
                <span className="text-code-green">&gt;</span> Senior Software Engineer
                <span className="text-white animate-cursor-blink ml-1">_</span>
              </div>
              
              <p className="text-gray-300 text-lg mb-8">
                I'm a Senior Software Engineer on GitHub's Applied Sciences team, building the evaluation
                infrastructure, anti-cheating graders, and agent sandboxes behind GitHub Copilot. Previously,
                I shipped symbol-graph context indexing for Visual Studio (two pending patents), cloud
                workstation orchestration for Azure Dev Box, and high-throughput AWS services at Amazon.
              </p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                <MotionLink
                  href="/about"
                  className="px-6 py-3 rounded bg-code-blue text-white font-medium flex items-center gap-2 hover:bg-blue-700 transition"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaUserAlt /> About Me
                </MotionLink>
                
                <MotionLink
                  href="/projects"
                  className="px-6 py-3 rounded bg-gray-800 text-white font-medium flex items-center gap-2 hover:bg-gray-700 transition"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaLaptopCode /> Projects
                </MotionLink>
                
                <MotionLink
                  href="/contact"
                  className="px-6 py-3 rounded bg-gray-800 text-white font-medium flex items-center gap-2 hover:bg-gray-700 transition"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaBriefcase /> Contact
                </MotionLink>
              </div>
            </motion.div>
            
            <motion.div 
              className="lg:w-1/2 max-w-lg"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <CodeBlock 
                code={codeSnippet} 
                language="javascript"
                fileName="mohaimen.js"
              />
            </motion.div>
          </div>
          
          <motion.div 
            className="mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="text-code-green mr-2">#</span> Featured Work
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {highlights.map((highlight) => (
                <div key={highlight.title} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-code-blue transition-colors flex flex-col">
                  <h3 className="text-code-yellow font-mono mb-2">{highlight.title}</h3>
                  <p className="text-gray-300 mb-4 flex-1">{highlight.description}</p>
                  <Link href="/projects" className="text-code-blue hover:underline flex items-center">
                    <span className="mr-2">See project details</span>
                    <FaArrowRight size={12} />
                  </Link>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <span className="text-code-green mr-2">#</span>
              <FaAward className="text-code-yellow mr-2" />
              Patent Applications
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {awards.map((award, index) => (
                <AwardCard 
                  key={index}
                  title={award.title}
                  description={award.description}
                  url={award.url}
                  year={award.year}
                  status={award.status}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}