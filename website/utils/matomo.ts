declare global {
    interface Window {
        _paq: unknown[][]
    }
}

// Only called when the runtime config carries a Matomo URL and site ID (see app.vue).
// Those come from NUXT_PUBLIC_MATOMO_URL / NUXT_PUBLIC_MATOMO_SITE_ID, which only
// production sets (shared/deploy.env): local dev and preprod never load the tracker.
export function matomo(trackerUrl: string, siteId: string) {

    console.info('init matomo analytics')

    var _paq = window._paq = window._paq || [];
    /* tracker methods like "setCustomDimension" should be called before "trackPageView" */
    // Not in Matomo's generated snippet, but required: the cookie banner (AppCookie.vue)
    // tells visitors that YouTube is the only thing setting cookies on the site.
    _paq.push(["disableCookies"]);
    // Filter, tab and media-player params: keep each page under a single URL in the reports.
    _paq.push(["setExcludedQueryParams", ["tab","tags","type","statut","status","target"]]);
    // Not a repeating timer: when the visitor blurs the tab, hides it or leaves the page,
    // Matomo sends one ping if at least 5 s (the minimum it accepts; default 15) have passed
    // since the last tracking request. Without it a single-page visit always lasts 0 s.
    // Pings are not page views (bounce rate is unaffected) and need no cookie.
    _paq.push(['enableHeartBeatTimer', 5]);
    _paq.push(['trackPageView']);
    _paq.push(['enableLinkTracking']);
    (function() {
        var u = trackerUrl.endsWith('/') ? trackerUrl : trackerUrl + '/';
        _paq.push(['setTrackerUrl', u+'matomo.php']);
        _paq.push(['setSiteId', siteId]);
        var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
        g.async=true; g.src=u+'matomo.js'; if (s && s.parentNode) s.parentNode.insertBefore(g,s);
    })();
}


export function updateMatomoWithNavigation(from: string) {
    console.log('hashchange', {
        pathname: window.location.pathname,
        title: document.title,
    })
    window._paq.push(['setCustomUrl', window.location.pathname])
    window._paq.push(['setDocumentTitle', document.title])
    window._paq.push(['setReferrerUrl', from])
    window._paq.push(['trackPageView'])
}
