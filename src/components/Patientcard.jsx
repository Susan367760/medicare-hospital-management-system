
function PatientCard(props) {
  return (
    <div>
      <h3>{props.name}</h3>
      <p>Age: {props.age}</p>
      <p>Gender: {props.gender}</p>
    </div>
  );
}

export default PatientCard;
