export default function Contact({ content, title }) {
  return (
    <section className="contact">
      <h2>{title}</h2>
      <p>
        Email: <a href={`mailto:${content.email}`}>{content.email}</a>
      </p>
      <p>
        LinkedIn:{' '}
        <a href={content.linkedin} target="_blank" rel="noreferrer">
          linkedin.com/in/muhamad-arif-m-yani-347617166
        </a>
      </p>
      <p>
        GitHub: <a href={content.github} target="_blank" rel="noreferrer">github.com/arif-yani</a>
      </p>
    </section>
  )
}
