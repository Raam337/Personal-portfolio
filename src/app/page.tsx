import Image from "next/image";
import { getProjectImage, getProjects } from "@/lib/content";

// Temporary page: shows that content from the repo reaches the site.
export default async function Home() {
  const projects = await Promise.all(
    getProjects("en").map(async (project) => ({
      ...project,
      coverImage: await getProjectImage(project.slug, project.cover),
    })),
  );

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-6">
      <h1 className="text-4xl font-bold">Robert Feldmanis</h1>
      <p className="text-lg">The new portfolio is being built here.</p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug} className="flex items-center gap-4">
            <Image src={project.coverImage} alt="" className="size-20 rounded-lg object-cover" />
            <div>
              <h2 className="font-bold">{project.title}</h2>
              <p>{project.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
