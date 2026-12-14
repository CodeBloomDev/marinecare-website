import f from "@/data/form.json";
export function Fields({
  survey = false,
  optional = false,
}: {
  survey?: boolean;
  optional?: boolean;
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
        return (
          <label key={k} className={k === "message" ? "full" : undefined}>
            {f.fields[k]}
            {k !== "imo" && " *"}
            {k === "message" ? (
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
    </div>
  );
}
