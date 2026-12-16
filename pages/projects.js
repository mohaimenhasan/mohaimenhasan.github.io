import Layout from '../components/Layout';
import ProjectCard from '../components/ProjectCard';
import { motion } from 'framer-motion';
import Link from 'next/link';

const MotionLink = motion(Link);

const projects = [
  {
    title: 'LLM Evaluation & Anti-Cheating Grading Platform',
    description: 'Engineered cross-platform grading and run-level orchestration across Linux, Windows, and self-hosted compute supporting 300K+ submitted runs and 10M+ task evaluations/month. Implemented LLM-as-judge privacy graders, security/benchmark-cheating graders, and a self-service grader registry.',
    tags: ['Python', 'SQL', 'Linux', 'Windows', 'Harbor'],
  },
  {
    title: 'Harbor Windows Agent Benchmark & Grading SDK',
    description: 'Built a Harbor-native benchmark of 58 real-world Windows tasks (preserving task instructions, environments, reference solutions, and verifiers) and a from-scratch grading SDK generating 2,600+ full-run reports/month across VS Code Copilot, Copilot CLI, and Copilot App.',
    tags: ['Python', 'Windows', 'Harbor', 'Agent Evaluation'],
  },
  {
    title: 'Multi-Agent Trajectory & Token Accounting Engine',
    description: 'Fixed multi-agent token accounting across telemetry ingestion, CLI reports, and model-comparison dashboards by parsing nested agent trajectories and preserving session identity so subagent token usage is accurately captured in efficiency comparisons.',
    tags: ['Python', 'Telemetry', 'CLI', 'Dashboards'],
  },
  {
    title: 'Copilot for Azure Compute & Dev Box MCP Server',
    description: 'Built an Azure OpenAI and Cosmos DB orchestration service translating natural-language requests into validated, user-approved cloud workstation execution plans (shipped initial release in 3 weeks), plus DevBox MCP tools enabling agentic workflows for 70,000+ monthly active users.',
    tags: ['Azure OpenAI', 'Cosmos DB', 'MCP', 'VS Code', 'TypeScript'],
  },
  {
    title: 'Visual Studio Symbol-Graph Semantic Context Engine',
    description: 'Co-developed semantic code context using indexed symbols and token-efficient code skeletons (Patent Application EP 4647896 A1), raising combined “no hallucination + problem solved” accuracy from 31.9% to 44.0% in offline evals and expanding regression testing to 500+ cases.',
    tags: ['C#', 'Visual Studio', 'Code Indexing', 'Embeddings'],
  },
  {
    title: 'Amazon Learn Authorization & Self-Service Portal',
    description: 'Built AWS CDK/API Gateway infrastructure, TypeScript auth/authz, and a React frontend that cut third-party learning-software licensing costs by $4M+ annually (30%).',
    tags: ['AWS CDK', 'API Gateway', 'TypeScript', 'React', 'Cognito'],
  },
  {
    title: 'Windows Zero-Downtime Certificate Rotation & Servicing',
    description: 'Extended geo-redundant Windows Packaging APIs serving 1.5M+ clients biweekly and built a .NET certificate-rotation service that cut maintenance downtime from 2 hours to under 30 seconds.',
    tags: ['.NET', 'Azure IaaS', 'Service Fabric', 'Windows'],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function Projects() {
  return (
    <Layout
      title="Selected Work | Mohaimen Khan"
      description="Selected systems, agent benchmarks, developer tools, and patents across GitHub Copilot, Visual Studio, Azure, and AWS."
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-white mb-6">
            <span className="text-code-green">&lt;</span>
            Selected Work
            <span className="text-code-green">/&gt;</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Selected systems, agent benchmarks, developer tools, and patents across GitHub Copilot, Visual Studio, Azure, and AWS.
          </p>
        </motion.div>

        <section aria-labelledby="selected-work-heading" className="mb-12">
          <h2 id="selected-work-heading" className="text-2xl font-bold text-white mb-8 flex items-center">
            <span className="text-code-green mr-2">#</span> Systems & Benchmarks
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                tags={project.tags}
              />
            ))}
          </motion.div>
        </section>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gray-800 rounded-xl p-8 border border-gray-700"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <span className="text-code-yellow mr-2">&gt;</span> Get in touch
          </h2>
          <p className="text-gray-300 mb-6">
            Want to dig into the architecture behind any of these systems? Get in touch or check out my{' '}
            <Link href="/fun-projects" className="text-code-blue hover:underline">Fun</Link> page for side builds.
          </p>
          <div className="flex flex-wrap gap-3">
            <MotionLink
              href="/contact"
              className="inline-block px-6 py-3 bg-code-blue text-white rounded font-medium hover:bg-blue-700 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact me
            </MotionLink>
            <MotionLink
              href="/fun-projects"
              className="inline-block px-6 py-3 bg-gray-700 text-white rounded font-medium hover:bg-gray-600 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Side builds
            </MotionLink>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
