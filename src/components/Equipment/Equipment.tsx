import Image from "next/image";
import { copy as c } from "@/data/copy";
import equipment from "@/data/equipment.json";
import { servicePhoto } from "@/data/media";

// Survey equipment, shown below the services on /services/.
export function Equipment() {
  return (
    <section className="equipment" id="equipment" aria-labelledby="equip-title">
      <h2 id="equip-title">{c.equipment}</h2>
      <p>{c.equipmentIntro}</p>
      <div className="cards">
        {equipment.map(({ name, use, key, alt }) => {
          const src = servicePhoto(key, true);
          return (
            <figure key={key}>
              {src && (
                <Image
                  src={src}
                  alt={alt}
                  width={800}
                  height={533}
                  loading="lazy"
                />
              )}
              <figcaption>
                <strong>{name}</strong>
                {use}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <p className="photoCredit">{c.equipmentPhotos}</p>
    </section>
  );
}
