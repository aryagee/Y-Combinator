import React from 'react';
import Card from './Card';
import './Swimlane.css';

export default function Swimlane(props) {
  const cards = props.clients.map(client => {
    return (
      <Card
        key={client.id}
        id={client.id}
        name={client.name}
        description={client.description}
        status={props.status}
      />
    );
  });

  return (
    <div className="Swimlane-column">
      <h2 className="Swimlane-title">{props.name}</h2>
      <div
        ref={props.dragRef}
        data-status={props.status}
        className="Swimlane-cards"
      >
        {cards}
      </div>
    </div>
  );
}
