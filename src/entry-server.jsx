import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";

import { AppContent } from "./App";
import ProjectDetail from "./pages/ProjectDetail";
import { homeProjectSlugs, getProjectBySlug } from "./constants/projectPages";

export { homeProjectSlugs, getProjectBySlug };

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <AppContent ProjectDetailComponent={ProjectDetail} />
      </StaticRouter>
    </React.StrictMode>
  );
}
