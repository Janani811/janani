// Events go to window.dataLayer, and Google Tag Manager passes them on to Google Analytics. Without
// Tag Manager they go nowhere. Never put personal details in an event.
type Params = Partial<Record<"button_location" | "link_type" | "project_name" | "art_title" | "art_medium", string>>;

// Tag Manager remembers every value until it is overwritten, so each event clears the others first.
const EMPTY = { button_location: undefined, link_type: undefined, project_name: undefined, art_title: undefined, art_medium: undefined };

export const pageType = () => (location.pathname === "/" ? "home" : location.pathname.split("/")[1]);

export const track = (event: string, params: Params) => {
  const w = window as unknown as { dataLayer?: object[] };
  (w.dataLayer ??= []).push({ ...EMPTY, ...params, page_type: pageType(), event });
};
