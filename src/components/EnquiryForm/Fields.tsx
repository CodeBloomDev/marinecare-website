import { services } from "@/data/services";
import f from "@/data/form.json";
export function Fields({
  survey = false,
  optional = false,
  selectedService = "",
}: {
  survey?: boolean;
  optional?: boolean;
  selectedService?: string;
}) {
  const keys = (
    survey ? f.instruction : [...f.common, "message"]
  ) as (keyof typeof f.fields)[];
  return (
    <div className="formFields">
      {keys.map((k) => {
        const props = {
          name: k,
          required: !optional && k !== "imo",
          maxLength: f.limits[k],
        };
        const options =
          k === "port"
            ? f.ports.map((port) => ({ slug: port, title: port }))
            : k === "survey"
              ? services
              : null;
        return (
          <label key={k} className={k === "message" ? "full" : undefined}>
            {f.fields[k]}
            {k !== "imo" && " *"}
            {options ? (
              <select
                {...props}
                defaultValue={k === "survey" ? selectedService : ""}
              >
                <option value="" disabled>
                  {f.choose}
                </option>
                {options.map((o) => (
                  <option key={o.slug} value={o.slug}>
                    {o.title}
                  </option>
                ))}
              </select>
            ) : k === "message" ? (
              <textarea {...props} />
            ) : (
              <input
                {...props}
                type={
                  k === "email"
                    ? "email"
                    : k === "phone"
                      ? "tel"
                      : k === "date"
                        ? "date"
                        : "text"
                }
                pattern={k === "imo" ? "[0-9]{7}" : undefined}
                autoComplete={
                  (
                    {
                      name: "name",
                      company: "organization",
                      email: "email",
                      phone: "tel",
                    } as Record<string, string>
                  )[k]
                }
              />
            )}
          </label>
        );
      })}
      {survey && (
        <label className="full">
          {f.files}
          <input
            name="files"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.docx"
            multiple
          />
          <small>{f.hint}</small>
        </label>
      )}
    </div>
  );
}
