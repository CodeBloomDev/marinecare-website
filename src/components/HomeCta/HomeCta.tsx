import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { homeCta } from "@/data/cta";
import { servicePhoto } from "@/data/media";
import { chatUrl, office } from "@/data/office";
import { Action } from "../Links/Links";

// Closing section of the home page: the message, then what happens after an instruction.
export function HomeCta() {
  const photo = servicePhoto(homeCta.photo);
  return (
    <section className="tint" aria-labelledby="home-cta">
      <div className="wrap section">
        <div className="homeCta">
          <div className="homeCtaLead">
            {photo && (
              <Image
                src={photo}
                alt=""
                width={1600}
                height={1067}
                loading="lazy"
              />
            )}
            <h2 id="home-cta">{homeCta.title}</h2>
            <div className="homeCtaActions">
              <Action label={homeCta.action} query="?type=survey" />
              <a
                className="button buttonOutline"
                href={chatUrl(office.phones[0])}
              >
                <MessageCircle aria-hidden />
                {homeCta.chat}
              </a>
            </div>
          </div>
          <div className="homeCtaSteps">
            <h3>{homeCta.stepsTitle}</h3>
            <ol>
              {homeCta.steps.map(([title, text]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
