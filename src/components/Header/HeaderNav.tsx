import { ChevronDown, ChevronRight } from "lucide-react";
import { people } from "@/data/company";
import { copy, navLabels } from "@/data/copy";
import { href, pages } from "@/data/pages";
import { DropdownPanel } from "../Dropdown/Dropdown";
import { HoverDropdown } from "../Dropdown/HoverDropdown";
import { NavLinks } from "../Links/Links";

export function HeaderNav() {
  return (
    <>
      <NavLinks items={["home"]} />
      <HoverDropdown className="aboutMenuWrapper">
        <details className="aboutMenu">
          <summary>
            {navLabels.about}
            <ChevronDown aria-hidden />
          </summary>
          <DropdownPanel className="aboutMenuPanel">
            <a href={href("about")}>
              {pages.about[0]}
              <ChevronRight aria-hidden />
            </a>
            <p>{copy.meetPrincipalSurveyors}</p>
            {people.map(({ name, slug }) => (
              <a key={slug} href={href("surveyors/" + slug)}>
                {name}
                <ChevronRight aria-hidden />
              </a>
            ))}
          </DropdownPanel>
        </details>
      </HoverDropdown>
      <NavLinks items={["services", "ports-and-assignments"]} />
    </>
  );
}
