import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './item.scss';
import type { Goal } from '../../store/goalStore.ts';
import type { Task } from '../../store/taskStore.ts';
import { useTaskStore } from '../../store/taskStore.ts';
import { useGoalStore } from '../../store/goalStore.ts';
import { useMenuStore } from '../../store/menuStore.ts';

const { removeTask} = useTaskStore.getState();
const { removeGoal} = useGoalStore.getState();


function Item(props:Task | Goal) {
  
  const IsActiveInMenu = useMenuStore((state) => state.menu.active);
  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (IsActiveInMenu === 'tasks') {
      removeTask(props as Task);
    } else {
      removeGoal(props as Goal);
    }
  }

  return (
    <Card style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{props.name}</Card.Title>
        <Card.Text className="fw-bold">
          Descripción
        </Card.Text>
        <Card.Text>
            {props.description}
        </Card.Text>
        <Card.Text className="fw-bold">
          Fecha de vencimiento
        </Card.Text>
        <Card.Text>
            {props.dueDate}
        </Card.Text>
        </Card.Body>
        <Card.Body>
        <Button onClick={(e) => handleRemove(e)}>Eliminar</Button>
      </Card.Body>
    </Card>
  );
}

export default Item;