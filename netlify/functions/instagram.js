exports.handler = async function(event, context) {
  try {
    const res = await fetch("https://www.instagram.com/getap_resort_arzni/", {
      headers: { "User-Agent": "bot" }
    });
    const html = await res.text();
    const match = html.match(/content="([^"]+Followers[^"]*)"/);
    let count = "28K";
    if (match && match[1]) {
      const followersStr = match[1].split('Followers')[0].trim();
      count = followersStr;
    }
    return {
      statusCode: 200,
      body: JSON.stringify({ followers: count }),
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message, followers: "28K" }) };
  }
};
