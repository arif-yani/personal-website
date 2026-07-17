export default function Experience({ content, title }) {
  return (
    <section className="experience">
      <h2>{title}</h2>
      {content.map((item) => (
        <div className="job" key={`${item.company}-${item.date}`}>
          <h3>{item.company}</h3>
          <p className="job-title">{item.title}</p>
          <p className="job-period">{item.date} • {item.location}</p>
          {item.bullets && (
            <ul>
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  )
}
