"use client";

import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Accordion,
  ListGroup,
  Modal,
  Form,
} from "react-bootstrap";
import { motion } from "framer-motion";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { SlArrowDown } from "react-icons/sl";

interface Task {
  id: number;
  title: string;
  completed: boolean;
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

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isToken, setIsToken] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showModalTask, setShowModalTask] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [taskName, setTaskName] = useState("");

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
      const resUser = await fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const dataUser = await resUser.json();
      setUser(dataUser.user);

      const resProjects = await fetch("/api/projects", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const dataProjects = await resProjects.json();
      setProjects(dataProjects.projects);
    } catch (err) {
      console.error("Failed to fetch user/projects", err);
    }
  };

  useEffect(() => {
    fetchUserAndProjects();
  }, []);

  const handleLogout = () => {
    Cookies.remove("token");
    setUser(null);
    setProjects([]);
    setIsToken(false);
    router.push("/login");
  };

  // ----------------- Project CRUD -----------------
  const handleCreateProject = async () => {
    if (!projectName) return;

    const token = Cookies.get("token");
    const userDataString = Cookies.get("User-data");
    const userData = userDataString ? JSON.parse(userDataString) : null;

    await fetch("/api/projects/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name: projectName, userrrId: userData?.id }),
    });

    setProjectName("");
    setShowModal(false);
    fetchUserAndProjects();
  };

  const handleUpdateProject = async (id: number) => {
    const token = Cookies.get("token");
    const name = prompt("Enter new project name");
    if (!name) return;

    await fetch(`/api/projects/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name }),
    });
    fetchUserAndProjects();
  };

  const handleDeleteProject = async (id: number) => {
    const token = Cookies.get("token");
    await fetch(`/api/projects/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchUserAndProjects();
  };

  // ----------------- Task CRUD -----------------
  const [currentProjectId, setCurrentProjectId] = useState<number | null>(null);

  const handleOpenTaskModal = (projectId: number) => {
    setCurrentProjectId(projectId);
    setTaskName("");
    setShowModalTask(true);
  };
  const handleToggleTask = async (task: Task) => {
    const token = Cookies.get("token");
    if (!token) return;

    await fetch(`/api/tasks/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ completed: !task.completed }),
    });

    fetchUserAndProjects();
  };

  const handleCreateTask = async () => {
    if (!taskName || !currentProjectId) return;

    const token = Cookies.get("token");
    if (!token) return;

    await fetch("/api/tasks/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title: taskName, projectId: currentProjectId }),
    });

    setTaskName("");
    setCurrentProjectId(null);
    setShowModalTask(false);
    fetchUserAndProjects();
  };

  const handleUpdateTask = async (taskId: number) => {
    const token = Cookies.get("token");
    const title = prompt("Enter new task title");
    if (!title) return;

    await fetch(`/api/tasks/${taskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title }),
    });

    fetchUserAndProjects();
  };

  const handleDeleteTask = async (taskId: number) => {
    const token = Cookies.get("token");
    await fetch(`/api/tasks/${taskId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchUserAndProjects();
  };

  return (
    <Container className="py-5 text-white">
      {/* Header */}
      <Row className="align-items-center mb-4">
        <Col>
          <motion.h1
            className="fw-bold display-5 text-white"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {user ? `Welcome, ${user.name}` : "Welcome"}
          </motion.h1>
        </Col>
        <Col className="text-end">
          {isToken ? (
            <Button variant="danger" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <Button variant="primary" onClick={() => router.push("/login")}>
              Login
            </Button>
          )}
        </Col>
      </Row>

      {/* Projects Accordion */}
      {isToken && (
        <Accordion alwaysOpen>
          {projects.length > 0 ? (
            projects.map((project) => (
              <Accordion.Item key={project.id} eventKey={String(project.id)}>
                <Accordion.Header>
                  <div className="d-flex w-100 justify-content-between align-items-center text-white p-3 rounded mb-2 shadow-sm">
                    <div className="fw-bold">{project.name}</div>
                    <div className="d-flex align-items-center gap-5">
                      <div className="d-flex align-items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline-warning"
                          onClick={() => handleUpdateProject(project.id)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() => handleDeleteProject(project.id)}
                        >
                          Delete
                        </Button>
                      </div>
                      <SlArrowDown size={18} />
                    </div>
                  </div>
                </Accordion.Header>
                <Accordion.Body>
                  {project.tasks.length > 0 ? (
                    <ListGroup variant="flush">
                      {project.tasks.map((task) => (
                        <ListGroup.Item
                          key={task.id}
                          className="d-flex justify-content-between align-items-center py-3"
                        >
                          <div
                            style={{ cursor: "pointer" }}
                            onClick={() => handleToggleTask(task)}
                          >
                            {task.completed ? "✅" : "⬜"} {task.title}
                          </div>

                          <div className="d-flex gap-5">
                            <div className="d-flex gap-2">
                              <Button
                                size="sm"
                                variant="outline-warning"
                                onClick={() => handleUpdateTask(task.id)}
                              >
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline-danger"
                                onClick={() => handleDeleteTask(task.id)}
                              >
                                Delete
                              </Button>
                            </div>
                          </div>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  ) : (
                    <p className="text-muted">No tasks yet</p>
                  )}
                  <Button
                    size="sm"
                    variant="outline-primary"
                    className="mt-2"
                    onClick={() => {
                      setCurrentProjectId(project.id);
                      setTaskName("");
                      setShowModalTask(true);
                    }}
                  >
                    ➕ Add Task
                  </Button>
                </Accordion.Body>
              </Accordion.Item>
            ))
          ) : (
            <p className="text-muted mt-3">
              You haven't created any projects yet.
            </p>
          )}
        </Accordion>
      )}

      {/* Create Project Button */}
      {isToken && (
        <Button
          variant="success"
          onClick={() => setShowModal(true)}
          className="mt-3"
        >
          ➕ Create Project
        </Button>
      )}

      {/* Modal for creating project */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create Project</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control
            type="text"
            placeholder="Project Name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreateProject}>
            Create
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal for creating task */}
      <Modal show={showModalTask} onHide={() => setShowModalTask(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Create Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Control
            type="text"
            placeholder="Task Name"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModalTask(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreateTask}>
            Create Task
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
