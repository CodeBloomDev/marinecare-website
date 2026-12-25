import { FileCheck, MapPin, ScrollText } from "lucide-react";
import { copy as c } from "@/data/copy";
import { office } from "@/data/office";
import { Separator } from "../ContactLinks/ContactLinks";

const rows = [
  { icon: MapPin, label: c.office, value: office.address },
  { icon: FileCheck, label: c.registered, ...office.registration },
  { icon: ScrollText, label: c.licence, ...office.licence },
];

export function CompanyDetails() {
  return (
    <div className="company">
      <div className="companyName">
        <h3>{office.name}</h3>
        <p>
          {c.founded} <strong>{office.founded}</strong>
        </p>
      </div>
      <dl>
        {rows.map(({ icon: Icon, label, value, ...row }) => (
          <div key={label}>
            <dt>
              <Icon aria-hidden />
              {label}
              <Separator />
            </dt>
            <dd>
              {value}
              {"issuer" in row && (
                <>
                  <Separator />
                  <span>{row.issuer}</span>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
