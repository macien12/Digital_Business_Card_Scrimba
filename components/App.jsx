
export default function App() {

  return (
    <>
    <div className="main">
      <header>
        <img src="/img/Maciej.jpg" width="320px" alt="portrait of myself"/>
        <div className="InfoEl">
          <h1>Maciej Nawrot</h1>
          <span>IT technician</span>
          <p>maciejnaw@pm.me</p>
          <div className="buttonsEl">
          <button className="emailBtn"><img src="/img/envelope-solid-full.svg" /> Email</button>
          <button className="linkdInBtn"><img src="/img/linkedin-brands-solid-full.svg" />LinkdIn</button>
          </div>
        </div>
      </header>
      <div className="about">
        <h2>About</h2>
        <p>I am a frontend developer with a particular interest in making things simple and automating daily tasks. I try to keep up with security and best practices, and am always looking for new things to learn.</p>
      </div>
      <div className="interests">
        <h2>Interests</h2>
        <p>Food expert. Music scholar. Reader. Internet fanatic. Bacon buff. Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.</p>
      </div>
      <footer>
        <img src="/img/square-twitter-brands-solid-full.svg" alt="Facebook logo"/>
        <img src="/img/square-facebook-brands-solid-full.svg" alt="Twitter logo"/>
        <img src="/img/square-instagram-brands-solid-full.svg" alt="Instagram logo"/>
        <img src="/img/square-github-brands-solid-full.svg" alt="Github logo"/>
      </footer>
    </div>
    </>
  )
}

