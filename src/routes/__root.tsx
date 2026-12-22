import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "Racks";

/**
 * Google Analytics visit counter. Runs only on the real site (racksthrift.com),
 * never in the Grok preview or on vercel.app test links. Visiting any page with
 * ?notrack=1 stops counting on that browser (owner opt-out); ?notrack=0 undoes it.
 */
const GA_ID = "G-YXC2SJVRES";
const GA_LOADER = `(function(){try{var h=location.hostname;if(h!=="www.racksthrift.com"&&h!=="racksthrift.com")return;var q=new URLSearchParams(location.search).get("notrack");if(q==="1")localStorage.setItem("racks.notrack","1");if(q==="0")localStorage.removeItem("racks.notrack");if(localStorage.getItem("racks.notrack")==="1")return;}catch(e){}window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};window.gtag("js",new Date());window.gtag("config","${GA_ID}");var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}";document.head.appendChild(s);})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Racks lists thrift shops in Memphis and the Mid-South and separates real stores from donation-only pins. Sunday, furniture, books, and bargain barns are marked only when a source says so.",
      },
      { name: "theme-color", content: "#12110e" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,620&family=Outfit:wght@380;480;580&display=swap",
      },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
    ],
    scripts: [{ children: GA_LOADER }],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
