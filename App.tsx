import React, { useMemo, useState } from 'react';

const QUOTES: string[] = [
  'You are allowed to rest and still be making progress.',
  'Small steps count. Today, one kind choice for yourself is enough.',
  'Even cloudy skies hold light behind them.',
  'Your feelings are valid, and this moment will pass.',
  'Gentleness is strength in a quiet form.',
  'Breathe in hope, breathe out pressure.',
  'You have survived every hard day before this one.',
  'Healing is not linear, and that is perfectly okay.'
];

const BREATHING_STEPS = [
  { label: 'Inhale', seconds: 4 },
  { label: 'Hold', seconds: 4 },
  { label: 'Exhale', seconds: 6 }
];

const App: React.FC = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isRelaxMode, setIsRelaxMode] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);

  const todayMessage = useMemo(() => {
    const index = new Date().getDate() % QUOTES.length;
    return QUOTES[index];
  }, []);

  const stepDuration = BREATHING_STEPS.reduce((total, step) => total + step.seconds, 0);

  const breathingStyle = {
    animationDuration: `${stepDuration}s`
  };

  const handleQuoteChange = () => {
    setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
  };

  const handleFeedbackSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setFeedbackSent(true);
    setTimeout(() => setFeedbackSent(false), 4000);
  };

  return (
    <div className={`app ${isRelaxMode ? 'relax-mode' : ''}`}>
      <div className="animated-sky" aria-hidden="true">
        <span className="cloud cloud-1" />
        <span className="cloud cloud-2" />
        <span className="cloud cloud-3" />
        <span className="twinkle twinkle-1" />
        <span className="twinkle twinkle-2" />
        <span className="twinkle twinkle-3" />
      </div>

      <header className="top-nav glass-panel">
        <h1>Gentle Uplift</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#relaxation">Relaxation</a>
          <a href="#motivation">Motivation</a>
          <a href="#guided-calm">Guided Calm</a>
          <a href="#contact">Feedback</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero glass-panel">
          <p className="eyebrow">A calming space for difficult days</p>
          <h2>Welcome. You do not have to carry everything alone.</h2>
          <p>
            This colorful, supportive corner is made to help you pause, breathe, and reconnect with hope.
            Explore calming visuals, gentle breathing guidance, and uplifting reminders.
          </p>
          <p className="today-message">Today&apos;s gentle reminder: “{todayMessage}”</p>
          <a className="primary-btn" href="#guided-calm">Start calming now</a>
        </section>

        <section id="relaxation" className="content-section">
          <div className="section-heading">
            <h3>Relaxation Center</h3>
            <p>Slow motion and soft visuals can help your nervous system settle.</p>
          </div>
          <div className="card-grid">
            <article className="card glass-panel">
              <h4>Drifting Particles</h4>
              <p>Watch the orbs float. Let your shoulders unclench while following their pace.</p>
              <div className="particle-field" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </article>

            <article className="card glass-panel">
              <h4>One-Tap Relax Mode</h4>
              <p>Turn on a softer atmosphere and start your calming audio in one click.</p>
              <button
                className="primary-btn"
                onClick={() => setIsRelaxMode((prev) => !prev)}
                type="button"
              >
                {isRelaxMode ? 'Disable Relax Mode' : 'Relax'}
              </button>
            </article>
          </div>
        </section>

        <section id="motivation" className="content-section">
          <div className="section-heading">
            <h3>Motivation Boost</h3>
            <p>When energy feels low, kind words can spark a little momentum.</p>
          </div>
          <div className="quote-card glass-panel" role="status" aria-live="polite">
            <p>“{QUOTES[quoteIndex]}”</p>
            <button className="primary-btn" onClick={handleQuoteChange} type="button">
              Show another quote
            </button>
          </div>
        </section>

        <section id="guided-calm" className="content-section">
          <div className="section-heading">
            <h3>Guided Calm</h3>
            <p>Follow this breathing rhythm and listen to soft ambient audio.</p>
          </div>

          <div className="guided-grid">
            <article className="card glass-panel breathing-card">
              <h4>Breathing Exercise</h4>
              <p>Inhale for 4 • Hold for 4 • Exhale for 6</p>
              <div className="breathing-orb" style={breathingStyle} aria-hidden="true" />
              <ol>
                {BREATHING_STEPS.map((step) => (
                  <li key={step.label}>{step.label}: {step.seconds}s</li>
                ))}
              </ol>
            </article>

            <article className="card glass-panel audio-card">
              <h4>Ambient Audio</h4>
              <p>Play this track while reading or taking a short break.</p>
              <audio
                controls
                onPlay={() => setIsAudioPlaying(true)}
                onPause={() => setIsAudioPlaying(false)}
              >
                <source
                  src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
                  type="audio/mpeg"
                />
                Your browser does not support the audio element.
              </audio>
              <p className="audio-status">{isAudioPlaying ? 'Audio is playing 🎧' : 'Audio is paused'}</p>
            </article>
          </div>
        </section>

        <section id="contact" className="content-section">
          <div className="section-heading">
            <h3>Contact & Feedback</h3>
            <p>Share what helped you or what you would like us to improve.</p>
          </div>

          <form className="feedback-form glass-panel" onSubmit={handleFeedbackSubmit}>
            <label>
              Name
              <input name="name" type="text" placeholder="Your name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={4} placeholder="Write your thoughts here..." required />
            </label>
            <button className="primary-btn" type="submit">Send feedback</button>
            {feedbackSent && <p className="success-note">Thank you for sharing. Your message was received.</p>}
          </form>
        </section>
      </main>
    </div>
  );
};

export default App;
