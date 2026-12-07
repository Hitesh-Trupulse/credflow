/**
 * Lead POST for /services and /software.
 * Resolves only when the response is ok. Do not flatten attribution.
 */

export const LEAD_ENDPOINT = "/api/leads";

export function payloadFrom(form) {
  const out = {};
  new FormData(form).forEach((v, k) => {
    out[k] = v;
  });
  const parse = (raw) => {
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  };
  out.attribution = {
    first_touch: parse(out.attribution_first_touch),
    last_touch: parse(out.attribution_last_touch),
  };
  delete out.attribution_first_touch;
  delete out.attribution_last_touch;
  out.submitted_at = new Date().toISOString();
  return out;
}

function postJson(body) {
  return fetch(LEAD_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then(async (res) => {
    if (!res.ok) {
      let message = "HTTP " + res.status;
      try {
        const data = await res.json();
        if (data && data.error) message = data.error;
      } catch {
        /* keep the status */
      }
      throw new Error(message);
    }
  });
}

export function submitLead(form) {
  return postJson(payloadFrom(form));
}

/** Fields already shaped for Zapier. The API drops junk before the hook runs. */
export function postLead(fields) {
  return postJson({ leadProfile: "raw", ...fields });
}
