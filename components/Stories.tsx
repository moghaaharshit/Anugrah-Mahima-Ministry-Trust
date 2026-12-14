import Image from "next/image";
import { BloomMark } from "./Marks";

const films = [
  {
    img: "/images/food.jpg",
    alt: "A child receives a meal",
  },
  {
    img: "/images/shelter.jpg",
    alt: "Children at home in the evening",
  },
  {
    img: "/images/girls.jpg",
    alt: "A child smiles at the camera",
  },
];

export default function Stories() {
  return (
    <section id="stories" className="stories">
      <div className="container">
        <span className="eyebrow">Stories of change</span>
        <h2 className="display">
          Transforming Childhoods,
          <br />
          One Story at a Time.
        </h2>
        <p className="stories-sub">
          These short films capture the real impact of your support across
          districts and pillars.
        </p>

        <div className="stories-grid">
          {films.map((film, index) => (
            <article key={film.img} className="video-card">
              <Image
                src={film.img}
                alt={film.alt}
                width={1392}
                height={752}
                sizes="(max-width: 900px) 100vw, 33vw"
                className="video-img"
              />

              <div className="video-labels">
                <span className="video-brand">EBG</span>
                <span className="video-channel">
                  <BloomMark className="video-mark" />
                  <span>
                    Children of Life
                    <br />
                    EBG Foundation
                  </span>
                </span>
              </div>

              <span className="play" aria-hidden="true">
                <span className="play-badge" />
              </span>
              <span className="visually-hidden">Play film {index + 1}</span>
            </article>
          ))}
        </div>

        <div className="stories-dots" aria-hidden="true">
          <span className="on" />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}
