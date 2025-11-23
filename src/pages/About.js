import React, { useState } from 'react';
import Timer from '../components/Timer';

export default function About() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <h2>О проекте</h2>
      <button onClick={() => setShow((v) => !v)}>
        {show ? 'Скрыть' : 'Показать'} Timer
      </button>
      {show && <Timer />}
    </div>
  );
}