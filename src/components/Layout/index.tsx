"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GiBloodyStash } from "react-icons/gi";
import { ChevronDown, ChevronRight, FolderKanban } from "lucide-react";
import Cookies from "js-cookie";
import { useRouter } from "next/router";

interface Task {
  id: number;
  title: string;
}

interface Project {
  id: number;
  name: string;
  tasks: Task[];
}

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Dashboard({ children }: { children: React.ReactNode }) {
  const [openProjectList, setOpenProjectList] = useState(false);
  const [openProjectIds, setOpenProjectIds] = useState<number[]>([]);
  const [isToken, setIsToken] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const router = useRouter();

  const fetchUserAndProjects = async () => {
    const token = Cookies.get("token");
    if (!token) {
      setIsToken(false);
      setUser(null);
      setProjects([]);
      return;
    }

    setIsToken(true);

    try {
      const resUser = await fetch("/api/auth/me");
      const dataUser = await resUser.json();
      setUser(dataUser.user);

      const resProjects = await fetch("/api/projects");
      const dataProjects = await resProjects.json();
      setProjects(dataProjects.projects || []);
    } catch (err) {
      console.error("Failed to fetch user/projects", err);
    }
  };

  useEffect(() => {
    fetchUserAndProjects();
  }, []);

  const handleLogout = () => {
    Cookies.remove("token");
    setIsToken(false);
    setUser(null);
    setProjects([]);
    setOpenProjectList(false);
    setOpenProjectIds([]);
    router.push("/login");
  };

  const handelParentProject = () => {
    if (!isToken) {
      router.push("/login");
      return;
    }
    setOpenProjectList((prev) => !prev);
  };

  const toggleProject = (id: number) => {
    setOpenProjectIds((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  return (
    <div className="layout flex">
      <aside className="sidebar py-0 w-64 bg-gray-900 text-white flex flex-col justify-between min-h-screen">
        <div>
          {/* Logo */}
          <div className="logo flex items-center gap-2 text-2xl font-bold justify-center p-4">
            <GiBloodyStash />
            <span>Taskly</span>
          </div>

          {/* Main dashboard */}
          <div className="main-dashboard p-2">
            <p className="main-text text-gray-400 text-xs mb-2">Main</p>
            <nav className="flex flex-col gap-1">
              <Link href="/" className="p-2 text-bold text-white rounded hover:bg-gray-800">
                Home
              </Link>

              {/* My Projects */}
              <button
                onClick={handelParentProject}
                className="flex justify-between items-center p-2 w-full rounded hover:bg-gray-800"
              >
                <span className="flex items-center gap-2">
                  <FolderKanban className="w-4 h-4" />
                  My Projects
                </span>
                {openProjectList ? <ChevronDown /> : <ChevronRight />}
              </button>

              {/* Show user projects */}
              {openProjectList &&
                isToken &&
                projects.map((project) => (
                  <div key={project.id} className="ms-md-3 ml-4 flex flex-col gap-1">
                    <button
                      onClick={() => toggleProject(project.id)}
                      className="flex justify-between items-center p-2 w-full rounded hover:bg-gray-800"
                    >
                      <span className="flex items-center gap-2">
                        <FolderKanban className="w-4 h-4" />
                        {project.name}
                      </span>
                      {openProjectIds.includes(project.id) ? (
                        <ChevronDown />
                      ) : (
                        <ChevronRight />
                      )}
                    </button>

                    {/* Tasks inside project */}
                    {openProjectIds.includes(project.id) &&
                      project.tasks.map((task) => (
                        <p
                         
                          key={task.id}
                          className="ms-md-3 ml-6 p-2 pb-0 rounded hover:bg-gray-700 text-gray-300 text-sm"
                        >
                          {task.title}
                        </p>
                      ))}
                  </div>
                ))}
            </nav>
          </div>
        </div>

        {/* Bottom menu */}
        <div className="bottom main-dashboard p-2">
          <p className="main-text text-gray-400 text-xs mb-2">Other</p>
          <nav>
            {isToken ? (
              <button
                onClick={handleLogout}
                className="block p-2 rounded hover:bg-gray-800 w-full text-left"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/"
                className="block p-2 rounded hover:bg-gray-800"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      </aside>

      {/* Main content */}
      <main className="main flex-1 bg-gray-100 p-6">{children}</main>
    </div>
  );
}
