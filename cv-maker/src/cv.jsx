

export default function Cv({ data }) {
  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.profession}</p>

      <h2>Education</h2>
      <p>{data.degree}, {data.uni}</p>
      <p>Graduated: {data.gradDate}</p>

      <h2>Work Experience</h2>
      <p><strong>{data.title}</strong> at {data.company}</p>
      <p>{data.startDate} - {data.endDate}</p>
      <p>{data.desc}</p>
    </div>
  );
}
