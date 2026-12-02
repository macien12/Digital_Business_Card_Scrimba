export default function Header() {
    return (
      <header>
        <img src="/img/Maciej.jpg" width="320px" alt="portrait of myself"/>
        <div className="InfoEl">
          <h1>Maciej N</h1>
          <span>IT technician</span>
          <p>maciejnaw@pm.me</p>

          <div className="buttonsEl">
          
                <a className="emailBtn" href="mailto:maciejnaw@pm.me">
                    <img src="/img/envelope-solid-full.svg" alt="" />
                    Email
                </a>
                <a className="linkdInBtn"
                  href="https://www.linkedin.com/in/maciej-nawrot-a65b3525a/"
                  target="_blank"
                  rel="noopener noreferrer">
                    <img src="/img/linkedin-brands-solid-full.svg" alt="" />
                    LinkedIn
                </a>

            </div>

        </div>
      </header>
    )
}