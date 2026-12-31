import { projects } from "../../data/projects";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { flags } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// ✅ Important for production (prevents 404 on Vercel)
export async function generateStaticParams() {
  return projects.filter((project) => !project.href).map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!flags.showProof || !project) notFound();

  return pageMetadata(`${project.title} | RakaVolt`, project.shortDescription, `/portfolio/${slug}`);
}

export default async function ProjectDetail({ params }: PageProps) {
  if (!flags.showProof) notFound();

  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 to-black py-16 px-6">
      <div className="max-w-7xl mx-auto max-md:text-center bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-blue-100">

        <Link
          href="/portfolio"
          className="text-sm text-blue-600 hover:text-blue-800 mb-8 inline-block"
        >
          ← Back to Portfolio
        </Link>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-blue-800 mb-6">
              {project.title}
            </h1>

            <section className="mb-8">
              <h2 className="text-lg font-semibold text-blue-700 mb-2">
                Problem
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {project.content.problem}
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-lg font-semibold text-blue-700 mb-2">
                Solution
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {project.content.solution}
              </p>
            </section>
          </div>

          <div className="relative w-full h-72 md:h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        </div>

        <section className="section-divider relative mt-12 max-md:pt-12">
          <h2 className="text-xl font-semibold text-blue-700 mb-6">
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {project.content.features.map((feature, i) => (
              <div
                key={i}
                className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 text-gray-700"
              >
                {feature}
              </div>
            ))}
          </div>
        </section>

        <section className="section-divider relative mt-12 max-md:pt-12">
          <h2 className="text-xl font-semibold text-blue-700 mb-6">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-3 max-md:justify-center">
            {project.content.techStack.map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="section-divider relative mt-12 max-md:pt-12">
          <h2 className="text-xl font-semibold text-blue-700 mb-6">
            Impact
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {project.content.impact.map((item, i) => (
              <div
                key={i}
                className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 text-gray-700"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
