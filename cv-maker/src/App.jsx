import { useState } from "react";
import Form from './form.jsx';
import Cv from './cv.jsx';
import './index.css'

export default function App() {
  const [formData, setFormData] = useState(null);
const [savedData, setSavedData] = useState(null);

return (
  <div>
    {!formData && <Form onSubmit={(data) => setFormData(data)} initialData={savedData} />}
    {formData && <Cv data={formData} onEdit={() => { setSavedData(formData); setFormData(null); }} />}
  </div>
);
}