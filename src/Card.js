import React from 'react';
import './Card.css';

export default function Card(props) {
  const colorClass =
    props.status === 'backlog'
      ? 'Card-grey'
      : props.status === 'in-progress'
      ? 'Card-blue'
      : 'Card-green';

  return (
    <div className={`Card ${colorClass}`} data-id={props.id}>
      <div className="Card-title">{props.name}</div>
    </div>
  );
}
