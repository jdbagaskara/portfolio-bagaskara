import "./globals.css";

import "@styles/css/plugins/bootstrap.min.css";
import "@styles/css/plugins/swiper.min.css";
import "@styles/css/plugins/font-awesome.min.css";
import "@styles/css/plugins/magnific-popup.css";
import '@styles/scss/style.scss';

import { register } from "swiper/element/bundle";
// register Swiper custom elements
register();

import AppData from "@data/app.json";

export const metadata = {
  title: {
		default: AppData.settings.siteName,
		template: "%s | " + AppData.settings.siteName,
	},
  description: AppData.settings.siteDescription,
}

const Layouts = ({
  children
}) => {
  return (
    <html lang="en">
      <body className="default--scrolling">
        {/* app */}
        <div className="art-app">
          {children}
        </div>
        {/* app end */}
      </body>
    </html>
  );
};
export default Layouts;
