import Image from 'next/image'

export default function Hero({ content, imageSrc }) {
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">{content.role}</span>
          <h1 className="name">Muhamad Arif M. Yani</h1>
          <p className="title">{content.title}</p>
          <p className="summary">{content.summary}</p>
        </div>
        <div className="hero-image">
          <Image
            src={imageSrc}
            alt="Profile photo of Muhamad Arif"
            width={320}
            height={320}
            className="profile-photo"
            priority
          />
        </div>
      </div>
    </section>
  )
}
