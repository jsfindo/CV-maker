export default function Cv({ data, onEdit }) {
  return (
    <div className="cv-wrapper">
      <div className="cv">
        <div className="cv-header">
          <h1>{data.name}</h1>
          <p className="profession">{data.profession}</p>
        </div>

        <div className="cv-section">
          <h2>Education</h2>
          <div className="cv-item">
            <div className="cv-item-header">
              <strong>{data.degree}</strong>
              <span>{data.gradDate}</span>
            </div>
            <p>{data.uni}</p>
          </div>
        </div>

        <div className="cv-section">
          <h2>Work Experience</h2>
          <div className="cv-item">
            <div className="cv-item-header">
              <strong>{data.title}</strong>
              <span>{data.startDate} – {data.endDate}</span>
            </div>
            <p className="company">{data.company}</p>
            <p>{data.desc}</p>
          </div>
        </div>

        <button className="edit-btn" onClick={onEdit}>Edit</button>
      </div>
    </div>
  );
}
