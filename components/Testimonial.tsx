import Image from "next/image";
import { HeartDoodle, QuoteMark } from "./Marks";

export default function Testimonial() {
  return (
    <section className="quote-section" aria-label="Message from our founder">
      <div className="container">
        <QuoteMark className="quote-mark" />

        <div className="quote-text">
          <p>
            Launching Children of Life inside EBG Powerhouse on Children&apos;s
            Day marks a defining moment for our Group and our city.
          </p>
          <p>
            This hub represents the discipline and ambition that drive EBG, while
            Children of Life represents our heart the promise that every child
            deserves food, shelter, clothes, health, education, and safety.
            Hyderabad now houses a place where ideas become outcomes and
            compassion becomes action.
          </p>
        </div>

        <div className="quote-author">
          <div className="quote-avatar">
            <Image
              src="/images/portrait.jpg"
              alt="Dr. Irfan Khan"
              width={880}
              height={880}
              sizes="112px"
            />
          </div>
          <div>
            <p className="quote-name">Dr. Irfan Khan</p>
            <p className="quote-role">Chairmen &amp; Founder, EBG Group</p>
          </div>

          <div className="quote-sign">
            <HeartDoodle className="quote-heart" />
            <p className="sign-text">
              Little ones
              <br />
              need a lot of love....
            </p>
          </div>
        </div>

        <div className="quote-dots" aria-hidden="true">
          <span className="on" />
          <span />
        </div>
      </div>
    </section>
  );
}
