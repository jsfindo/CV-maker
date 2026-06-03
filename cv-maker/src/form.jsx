import { useState } from "react";

export default function Form({ onSubmit , initialData}) {
  const [formData, setFormData] = useState(initialData || {
    name: "", profession: "", uni: "", gradDate: "",
    degree: "", company: "", startDate: "", endDate: "",
    title: "", desc: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div>
      <h1>Create your CV</h1>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Main Details</legend>
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} />

          <label htmlFor="profession">Profession</label>
          <input type="text" id="profession" name="profession" value={formData.profession} onChange={handleChange} />
        </fieldset>

        <fieldset>
          <legend>Education</legend>
          <label htmlFor="uni">University</label>
          <input type="text" id="uni" name="uni" value={formData.uni} onChange={handleChange} />

          <label htmlFor="gradDate">Graduation Date</label>
          <input type="date" id="gradDate" name="gradDate" value={formData.gradDate} onChange={handleChange} />

          <label htmlFor="degree">Degree</label>
          <input type="text" id="degree" name="degree" value={formData.degree} onChange={handleChange} />
        </fieldset>

        <fieldset>
          <legend>Work Experience</legend>
          <label htmlFor="company">Company</label>
          <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} />

          <label htmlFor="startDate">Start Date</label>
          <input type="date" id="startDate" name="startDate" value={formData.startDate} onChange={handleChange} />

          <label htmlFor="endDate">End Date</label>
          <input type="date" id="endDate" name="endDate" value={formData.endDate} onChange={handleChange} />

          <label htmlFor="title">Title</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} />

          <label htmlFor="desc">Description</label>
          <textarea id="desc" name="desc" value={formData.desc} onChange={handleChange} />
        </fieldset>

        <button type="submit">Generate CV</button>
      </form>
    </div>
  );
}