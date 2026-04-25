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
import { useTaskStore } from './store/taskStore.ts';
import { useGoalStore } from './store/goalStore.ts';
import { useMenuStore } from './store/menuStore.ts';

function App() {
  const [showModal, setShowModal] = useState(false);
  const handleOpenModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const tasks = useTaskStore((state) => state.tasks);
  const goals = useGoalStore((state) => state.goals);
  const isActiveInMenu = useMenuStore((state) => state.menu.active);

  useEffect(() => {
    useTaskStore.getState().setTasks([
      { id: 1, name: 'Tarea 1', description: 'Descripcion de la Tarea 1', dueDate: '2024-12-31' },
      { id: 2, name: 'Tarea 2', description: 'Descripcion de la Tarea 2', dueDate: '2024-11-30' },
    ]);

    useGoalStore.getState().setGoals([
      { id: 1, name: 'Meta 1', description: 'Descripcion de la Meta 1', dueDate: '2025-12-31' },
      { id: 2, name: 'Meta 2', description: 'Descripcion de la Meta 2', dueDate: '2025-11-30' },
    ]);

    useMenuStore.getState().setActive('tasks');
  }, []);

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
                {isActiveInMenu === 'tasks' ?(
                  tasks.map((task) => (
                  <Item key={task.id} {...task} />
                ))
                ) : (
                  goals.map((goal) => (
                    <Item key={goal.id} {...goal} />
                  ))
                )}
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
