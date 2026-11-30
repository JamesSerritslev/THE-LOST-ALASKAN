import {BasketIcon, CogIcon, DocumentTextIcon, EnvelopeIcon, HomeIcon} from "@sanity/icons";
import type {ComponentType} from "react";
import type {StructureResolver} from "sanity/structure";
import {SINGLETONS} from "./singletons";

const icons: Record<string, ComponentType> = {
  siteSettings: CogIcon,
  homePage: HomeIcon,
  menuPage: BasketIcon,
  aboutPage: DocumentTextIcon,
  contactPage: EnvelopeIcon,
};

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Pages")
    .items(
      SINGLETONS.map((page) =>
        S.listItem()
          .title(page.title)
          .icon(icons[page.type])
          .child(
            S.document()
              .schemaType(page.type)
              .documentId(page.id)
              .title(page.title),
          ),
      ),
    );
