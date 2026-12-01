import "../styles/Hero.css"

const Hero = () => {
  return (
    <section id='hero' className="layout-wrapper">
      <div className="hero-contents">
        <div className="title-main">
            <h1>Alpha</h1>
            <h1>Classic</h1>
        </div>
        <div className="title-sub">
            <h5 className="reveal-type">MODEL</h5>
            <h5 className="reveal-type">Oyster Perpetual</h5>
        </div>
      </div>
    </section>
  )
}

export default Hero