"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import React, { useRef, useState } from "react";
import { CLIP_NOTE, GAME_STEPS, GROUPS, NOTES, SPARE } from "./data.js";
import {
  DISCUSS_SECONDS,
  STEPS,
  TOTAL_SECONDS,
  WORK_SECONDS,
  formatTime,
  useSession,
  workStepIndex,
} from "./session.js";

const PATH_D =
  "M876.605 394.131C788.982 335.917 696.198 358.139 691.836 416.303C685.453 501.424 853.722 498.43 941.95 409.714C1016.1 335.156 1008.64 186.907 906.167 142.846C807.014 100.212 712.699 198.494 789.049 245.127C889.053 306.207 986.062 116.979 840.548 43.3233C743.932 -5.58141 678.027 57.1682 672.279 112.188C666.53 167.208 712.538 172.943 736.353 163.088C760.167 153.234 764.14 120.924 746.651 93.3868C717.461 47.4252 638.894 77.8642 601.018 116.979C568.164 150.908 557 201.079 576.467 246.924C593.342 286.664 630.24 310.55 671.68 302.614C756.114 286.446 729.747 206.546 681.86 186.442C630.54 164.898 492 209.318 495.026 287.644C496.837 334.494 518.402 366.466 582.455 367.287C680.013 368.538 771.538 299.456 898.634 292.434C1007.02 286.446 1192.67 309.384 1242.36 382.258C1266.99 418.39 1273.65 443.108 1247.75 474.477C1217.32 511.33 1149.4 511.259 1096.84 466.093C1044.29 420.928 1029.14 380.576 1033.97 324.172C1038.31 273.428 1069.55 228.986 1117.2 216.384C1152.2 207.128 1188.29 213.629 1194.45 245.127C1201.49 281.062 1132.22 280.104 1100.44 272.673C1065.32 264.464 1044.22 234.837 1032.77 201.413C1019.29 162.061 1029.71 131.126 1056.44 100.965C1086.19 67.4032 1143.96 54.5526 1175.78 86.1513C1207.02 117.17 1186.81 143.379 1156.22 166.691C1112.57 199.959 1052.57 186.238 999.784 155.164C957.312 130.164 899.171 63.7054 931.284 26.3214C952.068 2.12513 996.288 3.87363 1007.22 43.58C1018.15 83.2749 1003.56 122.644 975.969 163.376C948.377 204.107 907.272 255.122 913.558 321.045C919.727 385.734 990.968 497.068 1063.84 503.35C1111.46 507.456 1166.79 511.984 1175.68 464.527C1191.52 379.956 1101.26 334.985 1030.29 377.017C971.109 412.064 956.297 483.647 953.797 561.655C947.587 755.413 1197.56 941.828 936.039 1140.66C745.771 1285.32 321.926 950.737 134.536 1202.19C-6.68295 1391.68 -53.4837 1655.38 131.935 1760.5C478.381 1956.91 1124.19 1515 1201.28 1997.83C1273.66 2451.23 100.805 1864.7 303.794 2668.89";

const App = () => {
  const session = useSession();

  return (
    <main className="page">
      <Hero />
      <GameSection />
      <TimerSection session={session} />
      {GROUPS.map((group) => (
        <GroupSection key={group.id} group={group} session={session} />
      ))}
      <SpareSection />
      <NotesSection />
      <Footer />
    </main>
  );
};

export default App;

/* ---------------------------------- Hero --------------------------------- */

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });

  return (
    <section ref={ref} className="hero" style={{ position: "relative" }}>
      <div className="hero-top">
        <p className="eyebrow">A classroom game in three rounds</p>
        <h1 className="hero-title">
          Can AI <br /> Translate a <br /> Song?
        </h1>
        <p className="hero-sub">
          Three groups. Three AI translations. You judge the words, then you fix
          them.
        </p>
        <div className="hero-cta">
          <a className="btn btn-solid" href="#game">
            Read the rules
          </a>
          <a className="btn btn-ghost" href="#timer">
            Open the timer
          </a>
        </div>
        <LinePath className="hero-path" scrollYProgress={scrollYProgress} />
      </div>

      <div className="hero-card-wrap">
        <div className="hero-card">
          <p className="hero-card-kicker">The task in one line</p>
          <p className="hero-card-text">
            An AI translated the verse. Your group plays the judge. Listen to the
            clip, find the weak lines, and write a better version.
          </p>
          <div className="hero-card-meta">
            <p>
              3 groups <br /> 3 songs each
            </p>
            <p>
              4 min <br /> to assess and post-edit
            </p>
            <p>
              2 min <br /> to discuss
            </p>
            <p>
              {formatTime(TOTAL_SECONDS)} <br /> total run time
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const LinePath = ({ className, scrollYProgress }) => {
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.5, 1]);

  return (
    <svg
      width="1278"
      height="2319"
      viewBox="0 0 1278 2319"
      fill="none"
      overflow="visible"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d={PATH_D}
        stroke="#C2F84F"
        strokeWidth="20"
        strokeLinecap="round"
        style={{ pathLength }}
      />
    </svg>
  );
};

/* ---------------------------------- Game --------------------------------- */

const GameSection = () => {
  return (
    <section id="game" className="section game-section">
      <div className="section-head">
        <p className="eyebrow">Introduction</p>
        <h2 className="section-title">How the game works</h2>
        <p className="section-lede">
          A machine translated each verse into the other language. The result has
          mistakes, and some of them are hard to see. Your group holds one lens
          and uses it to judge the work.
        </p>
      </div>

      <div className="game-grid">
        {GAME_STEPS.map((step) => (
          <div className="game-card" key={step.n}>
            <div className="game-card-top">
              <span className="game-num">{step.n}</span>
              <span className="game-time">{step.time}</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        ))}
      </div>

      <div className="lens-strip">
        {GROUPS.map((group) => (
          <div className="lens-chip" key={group.id} style={{ "--accent": group.accent }}>
            <span className="lens-chip-num">Group {group.id}</span>
            <span className="lens-chip-name">{group.lens}</span>
          </div>
        ))}
      </div>

      <p className="game-note">
        Each group works alone. At the end, every group reads one post-edit
        aloud, and the class compares the three fixes.
      </p>
    </section>
  );
};

/* --------------------------------- Timer --------------------------------- */

const TimerSection = ({ session }) => {
  const { step, remaining, running, index, done } = session;
  const nextStep = STEPS[index + 1];

  return (
    <section id="timer" className="section timer-section">
      <div className="section-head">
        <p className="eyebrow">Session timer</p>
        <h2 className="section-title">Who works now</h2>
        <p className="section-lede">
          Press start. The timer moves through all nine songs by itself. Each song
          gives 4 minutes to assess and post-edit, then 2 minutes to discuss.
        </p>
      </div>

      <div className="timer-grid">
        <div className="timer-card" style={{ "--accent": step.accent }}>
          <div className="timer-top">
            <span className={`dot ${running ? "dot-live" : ""}`} />
            <span className="timer-state">
              {done ? "Session complete" : running ? "Running" : "Paused"}
            </span>
            <span className="timer-step">
              Step {index + 1} of {STEPS.length}
            </span>
          </div>

          <div className="timer-now">
            <p className="timer-group">
              Group {step.group} <span>{step.lens}</span>
            </p>
            <p className="timer-song">
              {step.song.artist}, “{step.song.title}”
            </p>
            <p className="timer-window">
              clip {formatTime(step.song.start)} to {formatTime(step.song.end)}
              <span className="timer-dot">·</span> song {step.songIndex + 1} of 3
            </p>
          </div>

          <p className="timer-phase">{step.phase}</p>

          <div className="timer-clock">
            <span className="timer-digits">{formatTime(remaining)}</span>
            <span className="timer-total">of {formatTime(step.seconds)}</span>
          </div>

          <div className="bar">
            <div
              className="bar-fill"
              style={{ width: `${Math.min(100, session.percent * 100)}%` }}
            />
          </div>

          <div className="timer-controls">
            <button className="btn btn-solid" onClick={session.toggle}>
              {running ? "Pause" : done ? "Restart" : "Start"}
            </button>
            <button className="btn btn-ghost" onClick={session.previous}>
              Back
            </button>
            <button className="btn btn-ghost" onClick={session.next}>
              Next
            </button>
            <button className="btn btn-ghost" onClick={session.reset}>
              Reset
            </button>
          </div>

          <p className="timer-next">
            {nextStep
              ? `Next: Group ${nextStep.group}, “${nextStep.song.title}”, ${nextStep.phase} (${formatTime(nextStep.seconds)})`
              : "Last step. Ask each group for one change and one open question."}
          </p>
        </div>

        <div className="queue">
          {GROUPS.map((group) => (
            <div className="queue-group" key={group.id}>
              <p className="queue-group-head">
                Group {group.id} <span>{group.lens}</span>
              </p>
              <ul>
                {group.songs.map((song) => {
                  const workIndex = workStepIndex(group.id, song.id);
                  const discussIndex = workIndex + 1;
                  return (
                    <li key={song.id}>
                      <button
                        className={`queue-row ${
                          index === workIndex || index === discussIndex
                            ? "is-now"
                            : index > discussIndex
                            ? "is-past"
                            : ""
                        }`}
                        onClick={() => session.goTo(workIndex)}
                        title={`Start the 4 minute timer for ${song.title}`}
                      >
                        <span className="queue-song">{song.title}</span>
                        <span className="queue-window">
                          {formatTime(song.start)} to {formatTime(song.end)}
                        </span>
                        <span className="queue-len">
                          {Math.round(WORK_SECONDS / 60)} +{" "}
                          {Math.round(DISCUSS_SECONDS / 60)} min
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* --------------------------------- Groups -------------------------------- */

const GroupSection = ({ group, session }) => {
  return (
    <section
      id={`group-${group.id}`}
      className="section group-section"
      style={{ "--accent": group.accent }}
    >
      <div className="group-section-head">
        <div className="group-section-num" aria-hidden="true">
          {String(group.id).padStart(2, "0")}
        </div>
        <div>
          <p className="eyebrow">Round {group.id}</p>
          <h2 className="section-title">{group.lens}</h2>
          <p className="section-lede">{group.aim}</p>
        </div>
      </div>

      <div className="song-grid">
        {group.songs.map((song, i) => (
          <SongCard
            key={song.id}
            group={group}
            song={song}
            order={i + 1}
            session={session}
          />
        ))}
      </div>
    </section>
  );
};

const SongCard = ({ group, song, order, session }) => {
  const [flipped, setFlipped] = useState(false);
  const [playing, setPlaying] = useState(false);
  const embed = `https://www.youtube-nocookie.com/embed/${song.video}?start=${
    song.start
  }&end=${song.end}&rel=0&modestbranding=1`;

  const flip = () => {
    setPlaying(false);
    setFlipped((v) => !v);
  };

  const setTimer = () => {
    session.goTo(workStepIndex(group.id, song.id));
    const el = document.getElementById("timer");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <article className={`song-card ${flipped ? "is-flipped" : ""}`}>
      <div className="flip-inner">
        <div className="face face-front">
          <div className="clip">
            {playing ? (
              <iframe
                src={`${embed}&autoplay=1`}
                title={`${song.artist}, ${song.title}, excerpt`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                className="clip-poster"
                onClick={() => setPlaying(true)}
                aria-label={`Play ${song.title} from ${formatTime(song.start)}`}
              >
                <img
                  src={`https://i.ytimg.com/vi/${song.video}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                />
                <span className="clip-play" aria-hidden="true">
                  ▶
                </span>
                <span className="clip-window">
                  {formatTime(song.start)} to {formatTime(song.end)}
                </span>
              </button>
            )}
          </div>

          <div className="card-body">
            <p className="card-kicker">
              Song {order} of 3 <span className="card-badge">{song.direction}</span>
            </p>
            <h3 className="card-title">{song.title}</h3>
            <p className="card-artist">{song.artist}</p>
            <p className="card-hint">Flip this card for the task.</p>
            <div className="card-actions">
              <button className="btn btn-solid" onClick={flip}>
                Show the task
              </button>
              <button className="btn btn-ghost" onClick={setTimer}>
                Set timer
              </button>
            </div>
          </div>
        </div>

        <div className="face face-back">
          <div className="back-top">
            <span className="back-num">Song {order}</span>
            <span className="back-title">
              {song.artist}, “{song.title}”
            </span>
          </div>

          <div className="back-scroll">
            <p className="back-label">What to listen for</p>
            <p className="back-text">{song.excerpt}</p>

            <p className="back-label">Your task</p>
            <p className="back-text">{song.task}</p>

            <p className="back-label">Keep in mind</p>
            <p className="back-text">{song.note}</p>

            <div className="back-times">
              <span>4 min assess and post-edit</span>
              <span>2 min discuss</span>
            </div>
          </div>

          <div className="card-actions">
            <button className="btn btn-lime" onClick={flip}>
              Back to the clip
            </button>
            <button className="btn btn-ghost light" onClick={setTimer}>
              Set timer
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

/* --------------------------------- Spare --------------------------------- */

const SpareSection = () => {
  return (
    <section className="section spare-section">
      <div className="spare-card">
        <p className="eyebrow">Spare clip</p>
        <h2 className="section-title">Need one more song?</h2>
        <p className="spare-text">
          {SPARE.artist}, “{SPARE.title}” ({SPARE.direction}, {formatTime(SPARE.start)}{" "}
          to {formatTime(SPARE.end)}). {SPARE.focus}
        </p>
        <a
          className="btn btn-ghost"
          href={`https://www.youtube.com/watch?v=${SPARE.video}&t=${SPARE.start}s`}
          target="_blank"
          rel="noreferrer"
        >
          Open on YouTube
        </a>
      </div>
    </section>
  );
};

/* --------------------------------- Notes --------------------------------- */

const NotesSection = () => {
  return (
    <section id="notes" className="section notes-section">
      <div className="section-head">
        <p className="eyebrow">Preparation and discussion notes</p>
        <h2 className="section-title">Before class</h2>
      </div>
      <ul className="notes-list">
        {NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <p className="timing-note">
        <strong>Timing note:</strong> {CLIP_NOTE}
      </p>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <h2 className="footer-mark">Judge the words. Fix the words.</h2>
      <div className="footer-meta">
        <p>
          3 groups <br /> one lens each
        </p>
        <p>
          4 min <br /> per song
        </p>
        <p>
          2 min <br /> discussion
        </p>
        <p>
          Arabic and English <br /> songs
        </p>
      </div>
      <p className="footer-credit">
        Scroll stroke adapted from Skiper 19 (skiperui.com).
      </p>
    </footer>
  );
};
