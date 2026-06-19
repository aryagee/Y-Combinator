import React, { useEffect, useRef, useState } from 'react';
import Dragula from 'dragula';
import 'dragula/dist/dragula.css';
import Swimlane from './Swimlane';
import './Board.css';

function getClients() {
  return [
    ['1','Stark, White and Abbott','Cloned Optimal Architecture', 'in-progress'],
    ['2','Wiza LLC','Exclusive Bandwidth-Monitored Implementation', 'complete'],
    ['3','Nolan LLC','Vision-Oriented 4Thgeneration Graphicaluserinterface', 'backlog'],
    ['4','Thompson PLC','Streamlined Regional Knowledgeuser', 'in-progress'],
    ['5','Walker-Williamson','Team-Oriented 6Thgeneration Matrix', 'in-progress'],
    ['6','Boehm and Sons','Automated Systematic Paradigm', 'backlog'],
    ['7','Runolfsson, Hegmann and Block','Integrated Transitional Strategy', 'backlog'],
    ['8','Schumm-Labadie','Operative Heuristic Challenge', 'backlog'],
    ['9','Kohler Group','Re-Contextualized Multi-Tasking Attitude', 'backlog'],
    ['10','Romaguera Inc','Managed Foreground Toolset', 'backlog'],
    ['11','Reilly-King','Future-Proofed Interactive Toolset', 'complete'],
    ['12','Emard, Champlin and Runolfsdottir','Devolved Needs-Based Capability', 'backlog'],
    ['13','Fritsch, Cronin and Wolff','Open-Source 3Rdgeneration Website', 'complete'],
    ['14','Borer LLC','Profit-Focused Incremental Orchestration', 'backlog'],
    ['15','Emmerich-Ankunding','User-Centric Stable Extranet', 'in-progress'],
    ['16','Willms-Abbott','Progressive Bandwidth-Monitored Access', 'in-progress'],
    ['17','Brekke PLC','Intuitive User-Facing Customerloyalty', 'complete'],
    ['18','Bins, Toy and Klocko','Integrated Assymetric Software', 'backlog'],
    ['19','Hodkiewicz-Hayes','Programmable Systematic Securedline', 'backlog'],
    ['20','Murphy, Lang and Ferry','Organized Explicit Access', 'backlog'],
  ].map(companyDetails => ({
    id: companyDetails[0],
    name: companyDetails[1],
    description: companyDetails[2],
    status: companyDetails[3],
  }));
}

function renderSwimlane(name, clients, dragRef, status) {
  return (
    <Swimlane
      name={name}
      clients={clients}
      dragRef={dragRef}
      status={status}
    />
  );
}

export default function Board() {
  const backlogRef = useRef(null);
  const inProgressRef = useRef(null);
  const completeRef = useRef(null);
  const [clients] = useState(() =>
    getClients().map(client => ({
      ...client,
      status: 'backlog',
    }))
  );

  useEffect(() => {
    const dragula = Dragula([
      backlogRef.current,
      inProgressRef.current,
      completeRef.current,
    ]).on('drop', (el, target) => {
      const status = target.dataset.status;

      el.classList.remove('Card-grey', 'Card-blue', 'Card-green');

      if (status === 'backlog') {
        el.classList.add('Card-grey');
      }

      if (status === 'in-progress') {
        el.classList.add('Card-blue');
      }

      if (status === 'complete') {
        el.classList.add('Card-green');
      }
    });

    return () => {
      dragula.destroy();
    };
  }, []);

  return (
    <div className="Board row">
      {renderSwimlane('Backlog', clients, backlogRef, 'backlog')}
      {renderSwimlane('In Progress', [], inProgressRef, 'in-progress')}
      {renderSwimlane('Complete', [], completeRef, 'complete')}
    </div>
  );
}
