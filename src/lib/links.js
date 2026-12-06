/** Extra anchor props for links that open in a new tab. */
export const linkProps = (link) =>
  link.external ? { target: "_blank", rel: "noreferrer" } : {};
