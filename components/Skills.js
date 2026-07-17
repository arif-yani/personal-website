export default function Skills({ content, title }) {
  return (
    <section className="skills">
      <h2>{title}</h2>
      <ul>
        {content.list.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <div className="certifications">
        <h3>Certifications</h3>
        {content.certifications.map((cert) => (
          <p key={cert}>{cert}</p>
        ))}
      </div>
    </section>
  )
}
