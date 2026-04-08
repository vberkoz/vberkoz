---
title: 'Expiration Timers in Bitburner: 1h vs 6h vs 24h (Which to Choose) ⏳'
pubDate: 2025-10-20
updatedDate: 2025-10-20
description: 'A practical guide to choosing Bitburner expiration timers: 1h, 6h, or 24h, with real scenarios, tradeoffs, and security impact.'
author: 'Vasyl Berkoz'
image:
    url: ''
    alt: ''
og_title: "Expiration Timers in Bitburner: 1h vs 6h vs 24h (Which to Choose) ⏳"
og_description: "Learn how to pick the right expiration time in Bitburner and balance speed, safety, and convenience."
og_type: "article"
og_url: "https://vberkoz.com/posts/expiration-timers-in-bitburner-1h-vs-6h-vs-24h-which-to-choose"
---

Expiration time looks like a small detail, but it changes the real security of a one-time link. Bitburner gives you three choices: 1 hour, 6 hours, or 24 hours. Which one should you use? This post gives a clear, human answer with real examples, not just theory.

If you want to test the flow while reading, you can use the app here: [bitburner.vberkoz.com](https://bitburner.vberkoz.com/).

### Why expiration matters at all 🔐

A one-time link already reduces exposure, but expiration limits how long the secret exists if nobody opens it. This helps in many realistic scenarios:

* the link is shared in a channel that gets logged,
* the recipient is busy and forgets,
* a bot indexes links,
* someone stumbles on the URL later.

Shorter expiration means less time for something to go wrong.

### The three choices in Bitburner (1h, 6h, 24h) ⏱️

Bitburner keeps it simple with three presets. This is good for usability. No long dropdowns, no confusion.

Each option is a tradeoff:

* **1 hour**: maximum security, minimum convenience.
* **6 hours**: balanced for workday sharing.
* **24 hours**: maximum convenience, still much safer than “forever”.

Let’s break each one down.

### 1 hour: best for high-risk secrets 🚨

Choose 1 hour when:

* the secret is very sensitive (production keys, admin accounts),
* you can reach the recipient fast,
* you want the smallest possible exposure window.

If the link leaks, the attacker has very little time. This is the strongest setting in terms of risk reduction.

Downside: if the recipient is in a different time zone or busy, the link might expire before they open it. So use this when timing is under your control.

### 6 hours: the safe default for work days ✅

6 hours is my practical favorite. It covers most “same-day” sharing:

* you send in the morning, they open before end of day,
* you send after lunch, still good for afternoon,
* you have some flexibility but not too much.

Security-wise, it is still short. The link will not survive overnight in most cases. This reduces the chance of late clicks or forgotten links.

If you are not sure which to pick, 6 hours is often the safest balanced choice.

### 24 hours: convenience first, still limited 🕒

24 hours is for:

* cross‑time‑zone teams,
* recipients who check messages only once per day,
* less sensitive secrets.

It is still far better than leaving a password in chat forever. But it does give a larger window if the link leaks.

Use this when the human schedule matters more than maximum security.

### A simple decision guide (fast mental model) 🧠

When choosing, ask:

1. How sensitive is the secret?
2. How fast will the recipient open it?
3. How risky is the channel?

Then follow this:

* High sensitivity + fast recipient → **1h**
* Normal sensitivity + same day → **6h**
* Low sensitivity + time zones → **24h**

This is not perfect, but it works in real life.

### Expiration is a safety net, not the main lock 🔒

Expiration reduces the time window, but it does not stop someone who already has the link. So treat it as a safety net.

The real protection still comes from:

* one‑time consumption,
* encryption in the browser,
* keeping the link private.

Expiration just makes the remaining risk smaller.

### What happens when a link expires 🧾

When the timer runs out, the link no longer works. Bitburner treats it as expired, and the secret is not retrievable.

This is good for security, but it also means:

* you cannot “revive” the same link,
* you must create a new link if needed.

So do not set a very short expiration if you expect delays.

### Why short expiration helps with real-world leaks 🕵️

Leaks are not always malicious. Most of the time they are accidental:

* someone sends a screenshot,
* a link is copied to a task ticket,
* an email is forwarded.

Short expiration helps because even if that happens, the link becomes useless quickly. It limits long‑tail exposure.

### Does 1h vs 6h really matter? 📉

Yes, because real attacks are often opportunistic. If an attacker sees a link hours later, it might already be dead. That is a big win.

Also, the shorter the window, the less likely a forgotten link is opened at the wrong time by someone else.

So if you can safely use 1h, do it. If not, 6h is still a good compromise.

### The human factor: avoid support friction 🙋

If the recipient is not technical, too short expiration can cause confusion:

* “Link expired, please send again.”
* “I was asleep when you sent it.”

If you expect this, pick 24h or at least 6h. Security that creates constant support issues is not effective.

### Best practices for teams 🧩

If you use Bitburner in a team, a simple policy helps:

* Use **1h** for production credentials.
* Use **6h** for internal but sensitive secrets.
* Use **24h** for low‑risk items.
* Always rotate secrets after use.

This gives clarity and reduces debates every time.

### SEO-friendly summary for quick readers 📌

Bitburner offers 1h, 6h, and 24h expiration timers. Shorter timers give stronger security by shrinking the exposure window if a link leaks. Choose 1h for very sensitive secrets, 6h for normal workday sharing, and 24h when time zones or convenience matter. Expiration is a safety net, not the main lock, but it makes accidental leaks far less risky.

### Final thoughts ✅

Expiration is one of the easiest ways to improve security without extra complexity. It is also a habit: the more sensitive the secret, the shorter the timer.

If you are unsure, default to 6h. If you can coordinate fast, use 1h. If convenience matters more, use 24h. You can try it yourself at [bitburner.vberkoz.com](https://bitburner.vberkoz.com/).

### Related Bitburner posts 🔗

* [Bitburner One-Time Links: What “Works Only Once” Really Means](/posts/bitburner-one-time-links-works-only-once)
* ["Key in the URL": Why Bitburner Can't Read Your Message](/posts/key-in-the-url-why-bitburner-cant-read-your-message)
* [Client-Side AES-256-GCM in Bitburner: Encryption in Your Browser](/posts/client-side-aes-256-gcm-bitburner-encryption-in-your-browser)
* [Password + URL Key: Defense-in-Depth in Bitburner](/posts/password-plus-url-key-defense-in-depth-bitburner)
* [The Hidden Risk of Copy-Pasting Passwords Into Chat Apps](/posts/hidden-risk-of-copy-pasting-passwords-into-chat-apps)
* [The Referrer Problem: How Secret URLs Can Leak (And How to Avoid It)](/posts/referrer-problem-secret-urls-can-leak-and-how-to-avoid-it)
