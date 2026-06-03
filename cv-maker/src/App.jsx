import { useState } from "react";
import Form from './form.jsx';
import Cv from './cv.jsx';

export default function App() {
  const [formData, setFormData] = useState(null);

  return (
    <div>
      {!formData && <Form onSubmit={(data) => setFormData(data)} />}
      {formData && <Cv data={formData} />}
    </div>
  );
}