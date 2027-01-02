/**
 * Conversion-funnel click tracking (GA4 via the existing gtag.js snippet in
 * layouts/partials/head.html — no new analytics platform is loaded here).
 *
 * Classifies clicks on existing links by URL pattern and sends a GA4 event.
 * No CTA markup, href, or page behavior is changed: this only listens.
 *
 * Event names and parameters are documented in
 * .agents/skills/analytics/references/conversion-events.md — keep that file
 * in sync with the classify() rules below.
 *
 * These events measure that a link was clicked, not what happened after —
 * see the "Attribution" section of that doc before adding anything that
 * implies a confirmed install, demo session, or docs read.
 */
(function () {
  "use strict";

  function classify(href) {
    if (!href) return null;

    if (/^https?:\/\/(?:www\.)?softaculous\.com\/demos(?:[/?#]|$)/i.test(href)) {
      return { event: "demo_launch" };
    }
    if (/\/demo\.html(?:[?#]|$)/.test(href)) {
      return { event: "demo_click" };
    }
    if (/\/install\.html(?:[?#]|$)/.test(href)) {
      return { event: "install_click" };
    }
    if (/\/docker\.html(?:[?#]|$)/.test(href)) {
      return { event: "docker_click" };
    }
    if (/\/church-management-software\/?(?:[?#]|$)/.test(href)) {
      return { event: "learn_click", params: { learn_type: "product_page" } };
    }
    if (/#features$/.test(href)) {
      return { event: "learn_click", params: { learn_type: "features_anchor" } };
    }
    if (/^https?:\/\/docs\.churchcrm\.io/.test(href)) {
      return { event: "docs_click" };
    }
    if (/^https?:\/\/github\.com\/ChurchCRM\/CRM\/releases/.test(href)) {
      return { event: "github_release_click" };
    }
    if (/^https?:\/\/github\.com\/ChurchCRM\/CRM(?:\/|$)/.test(href)) {
      return { event: "github_click" };
    }
    return null;
  }

  function ctaLocation(link) {
    var explicit = link.getAttribute("data-ga-location");
    if (explicit) return explicit;
    if (link.closest("nav")) return "navbar";
    if (link.closest("footer")) return "footer";
    return "page_content";
  }

  var viewNetwork = document.body.getAttribute("data-social-network");
  if (viewNetwork && typeof window.gtag === "function") {
    window.gtag("event", "link_in_bio_view", {
      social_network: viewNetwork,
      page_path: window.location.pathname,
    });
  }

  // docs.churchcrm.io is a separate GA4 property: tag the hop so it keeps its source.
  function tagDocsLink(link) {
    if (link.hostname !== "docs.churchcrm.io" || /[?&]utm_source=/.test(link.search)) return;
    var sep = link.search ? "&" : "?";
    link.search +=
      sep +
      "utm_source=churchcrm_io&utm_medium=referral&utm_campaign=site_navigation&utm_content=" +
      ctaLocation(link);
  }

  function onLinkActivate(event) {
    var link = event.target.closest("a[href]");
    if (!link) return;
    tagDocsLink(link);

    // Only the language menu and the /languages/ list put hreflang on a link.
    var language = link.getAttribute("hreflang");
    if (language && typeof window.gtag === "function") {
      window.gtag("event", "select_language", {
        selected_language: language,
        source_page: window.location.pathname,
      });
      return;
    }

    var match = classify(link.getAttribute("href"));
    if (!match && /^https?:$/.test(link.protocol) && link.hostname !== window.location.hostname) {
      match = { event: "outbound_click", params: { link_domain: link.hostname } };
    }
    if (!match) return;

    if (typeof window.gtag !== "function") return;

    var params = {
      link_url: link.href,
      link_text: (link.textContent || "").trim().slice(0, 100),
      cta_location: ctaLocation(link),
      page_path: window.location.pathname,
    };
    var network = document.body.getAttribute("data-social-network");
    if (network) params.social_network = network;
    if (match.params) {
      for (var key in match.params) {
        if (Object.prototype.hasOwnProperty.call(match.params, key)) {
          params[key] = match.params[key];
        }
      }
    }

    window.gtag("event", match.event, params);
  }

  document.addEventListener("click", onLinkActivate, true);
  document.addEventListener("auxclick", onLinkActivate, true);
})();
