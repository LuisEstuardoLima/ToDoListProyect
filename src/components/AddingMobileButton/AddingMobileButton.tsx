import Button from 'react-bootstrap/Button';
import './AddingMobileButton.scss';

function AddingMobileButton() {
  return (
    <div className='adding-mobile-button'>
      <Button variant="info" className='btn-addgoal float-left'>Add Goal</Button>
    </div>
  );
}

export default AddingMobileButton;