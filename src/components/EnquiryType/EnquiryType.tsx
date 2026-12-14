import f from "@/data/form.json";

export function EnquiryType({
  changed,
  survey,
}: {
  survey: boolean;
  changed: (survey: boolean) => void;
}) {
  return (
    <fieldset className="enquiryType">
      <legend>{f.kind} *</legend>
      <div>
        {[
          ["contact", f.general],
          ["instruction", f.surveyRequest],
        ].map(([value, label]) => (
          <label key={value}>
            <input
              type="radio"
              name="kind"
              value={value}
              checked={survey ? value === "instruction" : value === "contact"}
              required
              onChange={() => changed(value === "instruction")}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
