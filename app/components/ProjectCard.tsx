/* eslint-disable react-hooks/exhaustive-deps */

import { FaLink, FaGithub, FaYoutube } from "react-icons/fa";
import { useMemo } from "react";
import Image from "next/image";
import Badge from "./Badge";



interface Technology {
  name: string;
  color: string;
  logo: string;
}


interface ProjectProps {
  project: {
    id: number;
    title: string;
    description: string;
    deployUrl?: string;
    repoUrl: string;
    technologies: Technology [];
    thumbnail: string;
    youtube?: string;
  };
}



function ProjectCard({ project }: ProjectProps) {
  const { title, description, deployUrl, repoUrl, technologies, thumbnail,youtube } =
    project;

  //memorização
  const renderedProject = useMemo(() => {
    if (!title || !description) return null;
    return (
      <div className="project mb-2 gap-4">
        <Image
          src={thumbnail + ".png"}
          className="zoom"
          alt="thumbnail"
          width={500}
          height={300}
          style={{ width: "100%", height: "auto" }}
          unoptimized
        />
        <a
          className="no-underline mt-5"
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
        >
          <h2 className="text-3xl mt-4 mb-2 uppercase font-bold ">{title}</h2>
        </a>
        <div className="flex-grow h-auto mb-2">
          
          <p className=" flex flex-wrap gap-2 mt-2 mb-2 font-bold">
            Tecnologias: {
              technologies.map((p,i) => <Badge key={i} color={p.color} label={p.name} logo={p.logo} style="for-the-badge" />)
            }
          </p>
          <p className=" text-justify min-h-[5rem] w-full">
            {description}
          </p>
        </div>
        <div className=" flex justify-left space-x-4 w-full">
          {deployUrl && (
            <a
              href={deployUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              <FaLink className="mx-1" /> Ver Site
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              <FaGithub className="mx-1" /> Repositório
            </a>
          )}
            {youtube && (
            <a
              href={youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="button"
            >
              <FaYoutube className="mx-1" /> Vídeo
            </a>
          )}
        </div>
      </div>
    );
  }, [project]);

  return renderedProject;
}

export default ProjectCard;
