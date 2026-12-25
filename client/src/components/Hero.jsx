import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <section className="profile-intro" aria-labelledby="profile-name">
      <div className="profile-cover-art" aria-hidden="true"><span className="cover-orbit cover-orbit-one"/><span className="cover-orbit cover-orbit-two"/><span className="cover-sun"/></div>
      <div className="profile-avatar-frame"><img className="profile-avatar" src="/priyanshu-profile.jpg" alt={profile.name} /></div>
      <div className="profile-heading">
        {/* <p className="micro-label">PORTFOLIO / {new Date().getFullYear()}</p> */}
        <h1 id="profile-name">{profile.name}</h1>
        <p className="profile-tagline">{profile.tagline}</p>
      </div>
    </section>
  )
}
