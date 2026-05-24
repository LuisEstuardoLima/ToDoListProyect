import { useEffect, useState } from 'react'
import './App.scss'
import Item from './components/item/item.tsx'
import FormTaskAndGoal from './components/Form/Form.tsx';
import Menu from './components/Menu/Menu.tsx';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import AddingMobileButton from './components/AddingMobileButton/AddingMobileButton.tsx';
import Modal from 'react-bootstrap/Modal';
import { useTaskStore, initializeTasks } from './store/taskStore.ts';
import { useGoalStore, initializeGoals } from './store/goalStore.ts';
import { useMenuStore } from './store/menuStore.ts';

function App() {

  const tasks = useTaskStore((state) => state.tasks);
  const goals = useGoalStore((state) => state.goals);
  const isActiveInMenu = useMenuStore((state) => state.menu.active);

  useEffect(() => {
    initializeTasks();
    initializeGoals();
  }, [])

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

              {isActiveInMenu === 'tasks' ?
              <div key="tasks" className='scrolling'>
                {tasks.map((task) => (
                  <Item key={task._id} {...task} />
                ))}
              </div>
                 :
              <div key="goals" className='scrolling'>
                {goals.map((goal) => (
                    <Item key={goal._id} {...goal} />
                  ))}
              </div>
              }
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
