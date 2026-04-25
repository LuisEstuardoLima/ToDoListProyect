import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './Form.scss';
import { useTaskStore } from '../../store/taskStore.ts';
import { useGoalStore } from '../../store/goalStore.ts';  
import { useMenuStore } from '../../store/menuStore.ts';
import { useRef } from 'react';

type FormTaskAndGoalProps = {
  onAdd?: () => void;
}

function FormTaskAndGoal({ onAdd }: FormTaskAndGoalProps) {

  const inoutRefName = useRef<HTMLInputElement>(null);
  const inoutRefDescription = useRef<HTMLTextAreaElement>(null);
  const inoutRefDueDate = useRef<HTMLInputElement>(null);
  const isActiveInMenu = useMenuStore((state) => state.menu.active);
const addTask = useTaskStore((state) => state.addTask);
const addGoal = useGoalStore((state) => state.addGoal); 

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    const name = inoutRefName.current?.value;
    const description = inoutRefDescription.current?.value;
    const dueDate = inoutRefDueDate.current?.value;
    if (name && description && dueDate) {
      if (isActiveInMenu === 'tasks') {
        addTask({ id: Date.now(), name, description, dueDate });
      } else {
        addGoal({ id: Date.now(), name, description, dueDate });
      }
    if (onAdd) {
      onAdd();
    }
    }
  }
  return (
    <div className='space form-margin'>
        <Form onSubmit={handleSubmit}>
        
        <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" ref={inoutRefName} />
        </Form.Group>

            <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control as="textarea" rows={3} ref={inoutRefDescription} />
        </Form.Group>
        <Form.Group className="mb-3">
            <Form.Label>Due Date</Form.Label>
            <Form.Control type="date" ref={inoutRefDueDate} />
        </Form.Group>
        <Button variant="primary" type="submit">
        Add Goal
      </Button>
    </Form>
    </div>
  );
}

export default FormTaskAndGoal;