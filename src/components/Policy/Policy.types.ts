export type Paragraph = string | [title: string, text: string];
// JSON imports widen tuples, so the clause shape is restated here.
export type PolicyDocument = {
  title: string;
  intro: string[];
  clauses: [title: string, body: Paragraph[]][];
};
