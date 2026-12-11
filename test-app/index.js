let { IPinfoWrapper, LruCache } = require("node-ipinfo");

let cacheOptions = {
    max: 5000,
    ttl: 24 * 1000 * 60 * 60
};
let cache = new LruCache(cacheOptions);

let token = process.env.IPINFO_TOKEN;
let ipinfo = new IPinfoWrapper(token, cache);

ipinfo.lookupIp("1.1.1.1").then((response) => {
    console.log(response);
});

// ASN lookups require a token. Dependabot-triggered CI runs don't get one.
if (token) {
    ipinfo.lookupASN("AS123").then((response) => {
        console.log(response);
    });
} else {
    console.log("IPINFO_TOKEN not set, skipping lookupASN");
}
