import { Card, Col, Container, Row } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <main className="auth-wrapper d-flex align-items-center py-5">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={5}>
            <Card className="card-soft">
              <Card.Body className="p-4 p-lg-5">
                <Outlet />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  )
}
