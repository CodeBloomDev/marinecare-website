import { NotFound } from "@/components/NotFound/NotFound";
import { copy } from "@/data/copy";
import { social } from "@/data/social";

const { title, text } = copy.notFound;
export const metadata = {
  title: title + " | MARINECARE",
  description: text,
  ...social(title, text, "/"),
};
export default NotFound;
