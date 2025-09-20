import { Container, Row, Col, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function Home() {
  const router = useRouter();
  const token = Cookies.get("token");
  return (
    <section
      className="hero-section  text-white d-flex align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <Container>
        <Row className="justify-content-center text-center">
          <Col md={8}>
            <motion.h1
              className="fw-bold display-5 mb-3"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Organize Your Projects & Tasks Effortlessly
            </motion.h1>

            <motion.p
              className="lead mb-4"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Create projects, add tasks, track progress, and stay on top of
              your work — all in one simple task management app.
            </motion.p>

            <motion.div
              className="d-flex justify-content-center gap-3 mb-4"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button
                variant="light"
                size="lg"
                onClick={() => {
                  const token = Cookies.get("token");
                  if (!token) {
                    router.push("/login");
                  } else {
                    router.push("/dashboard");
                  }
                }}
              >
                Get Started
              </Button>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
