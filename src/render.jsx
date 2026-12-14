import { renderToString } from "react-dom/server";
import App from "./App";
export const render = (path, data) =>
  renderToString(<App path={path} data={data} />);
