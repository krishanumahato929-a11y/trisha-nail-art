const crypto = require("crypto");

const PUBLIC_ID = "trisha_nail_art/site_data.json";

function getCloudinaryCreds() {
  let cloudName = process.env.CLOUDINARY_CLOUD_NAME || "";
  let apiKey = process.env.CLOUDINARY_API_KEY || "";
  let apiSecret = process.env.CLOUDINARY_API_SECRET || "";

  if ((!cloudName || !apiKey || !apiSecret) && process.env.CLOUDINARY_URL) {
    const match = process.env.CLOUDINARY_URL.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
    if (match) {
      apiKey = apiKey || match[1];
      apiSecret = apiSecret || match[2];
      cloudName = cloudName || match[3];
    }
  }

  return {
    cloudName: cloudName.trim(),
    apiKey: apiKey.trim(),
    apiSecret: apiSecret.trim()
  };
}

exports.handler = async function (event) {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store, no-cache, must-revalidate",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, PUT, POST, OPTIONS"
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers, body: "" };
  }

  const { cloudName, apiKey, apiSecret } = getCloudinaryCreds();
  if (!cloudName || !apiKey || !apiSecret) {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        configured: false,
        error: "Cloudinary env vars missing on Netlify (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET)"
      })
    };
  }

  if (event.httpMethod === "GET") {
    try {
      const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
      const metaRes = await fetch(
        `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/resources/raw/upload/${PUBLIC_ID}`,
        { headers: { Authorization: `Basic ${auth}` } }
      );

      if (metaRes.status === 404) {
        return { statusCode: 200, headers, body: JSON.stringify({ configured: true, record: null }) };
      }

      if (!metaRes.ok) {
        const errData = await metaRes.json().catch(() => ({}));
        return {
          statusCode: 502,
          headers,
          body: JSON.stringify({ error: (errData.error && errData.error.message) || "Failed to read remote sync metadata" })
        };
      }

      const meta = await metaRes.json();
      if (!meta.secure_url) {
        return { statusCode: 200, headers, body: JSON.stringify({ configured: true, record: null }) };
      }

      const dataRes = await fetch(`${meta.secure_url}?_t=${Date.now()}`);
      if (!dataRes.ok) {
        return { statusCode: 502, headers, body: JSON.stringify({ error: "Failed to download remote sync JSON" }) };
      }
      const record = await dataRes.json();
      return { statusCode: 200, headers, body: JSON.stringify({ configured: true, record }) };
    } catch (err) {
      return { statusCode: 500, headers, body: JSON.stringify({ error: err.message || "Sync GET error" }) };
    }
  }

  if (event.httpMethod === "PUT" || event.httpMethod === "POST") {
    let payload;
    try {
      payload = JSON.parse(event.body || "{}");
    } catch (e) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid JSON body" }) };
    }

    const base64Json = Buffer.from(JSON.stringify(payload)).toString("base64");
    const fileData = `data:application/json;base64,${base64Json}`;
    const timestamp = Math.floor(Date.now() / 1000);
    const paramsToSign = `invalidate=true&overwrite=true&public_id=${PUBLIC_ID}&timestamp=${timestamp}${apiSecret}`;
    const signature = crypto.createHash("sha1").update(paramsToSign).digest("hex");

    const form = new URLSearchParams();
    form.append("file", fileData);
    form.append("public_id", PUBLIC_ID);
    form.append("overwrite", "true");
    form.append("invalidate", "true");
    form.append("timestamp", String(timestamp));
    form.append("api_key", apiKey);
    form.append("signature", signature);

    try {
      const uploadRes = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/raw/upload`, {
        method: "POST",
        body: form
      });
      const uploadData = await uploadRes.json();
      if (!uploadRes.ok || !uploadData.secure_url) {
        return {
          statusCode: uploadRes.status || 502,
          headers,
          body: JSON.stringify({ error: (uploadData.error && uploadData.error.message) || "Failed to save sync JSON" })
        };
      }
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ ok: true, updatedAt: payload.updatedAt || Date.now() })
      };
    } catch (err) {
      return { statusCode: 500, headers, body: JSON.stringify({ error: err.message || "Sync PUT error" }) };
    }
  }

  return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
};
