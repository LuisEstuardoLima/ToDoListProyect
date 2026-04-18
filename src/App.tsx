import { useState } from 'react'
import './App.scss'
import Item from './components/item/item.tsx'
import FormTaskAndGoal from './components/Form/Form.tsx';
import Menu from './components/Menu/Menu.tsx';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton.tsx';
import Modal from 'react-bootstrap/Modal';

function App() {
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  return (
    <div className="App">
      <Menu />
      <Container>
        <Row>
          <Col className="d-none d-md-block">
          <FormTaskAndGoal />
          </Col>
        
          <Col>
            <div className='d-md-none overlapping-div' onClick={handleOpenModal}>
              <AddingMobileButton />
            </div>
            <Row>
              <div className='scrolling'>
                <Item />
                <Item />
                <Item />
                <Item />
                <Item />
                <Item />
                <Item />
                <Item />
                <Item />
                <Item />
              </div>
            </Row>
          </Col>
        </Row>      
      </Container>


      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Agregar Tarea</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <FormTaskAndGoal onAdd={handleCloseModal} />
        </Modal.Body>
      </Modal>
      </div>
  )
}

export default App
