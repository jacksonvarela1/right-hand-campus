/* Right Hand tour: the revenue and costs slides (five quick slides, about 60 s).
   Every number lives in DATA with its source, so a change in the financials is a one-line edit here.
   Sources: final-presentation/financials/Right-Hand-NWA-Financials.xlsx (sheets One client, one month / Break-even and
   capacity / Actuals), script/QA-Prep.md, the deck's slides 13 and 14, the business model canvas, the site's buy section.
   External facts were checked on the vendors' own pages on Dec 2, 2026.
   Each slide: { kick, head, sub, dur (ms), fs (font scale), build(el, c, M) }. c.on(ms, selector) reveals,
   c.count(...) ticks a number, c.at(ms, fn) runs anything. All of it runs on the tour's clock, so pause and back work. */
(function () {
  "use strict";
  var DATA = {
    price: 299,              // ASSUMPTION: Starter plan, two tasks (One client!B6, QA-Prep Q21)
    pilot: 199,              // ASSUMPTION: first month (slide 14 speech, One client!E6 note)
    hours: 4, rate: 15,      // ASSUMPTION: 4 h a month at $15 (One client!B7, B8)
    ai: 13.33,               // ASSUMPTION: one $200 AI plan shared across 15 clients (B9:B11)
    fee: 8.97,               // ASSUMPTION: Stripe 2.9% + $0.30 on $299 (B12, B13)
    margin: 216.70,          // One client!B31 (72.5% of the price)
    perClientBE: 230.03,     // price - time - card fee; the AI plan sits in the fixed bills (QA-Prep Q57)
    fixed: 362.67,           // Break-even and capacity: fixed monthly costs
    breakEven: 2,            // Break-even!D23 = 1.58, rounded up
    fixedItems: [            // ASSUMPTION, Break-even sheet B6:B15 (yearly / 12)
      { label: "AI plan (one seat)", v: 200, color: "#6FA8FF" },
      { label: "Liability insurance", v: 91.67, color: "#B79CFF" },
      { label: "Tax return help", v: 41.67, color: "#4FD1A1" },
      { label: "Design and scheduling software", v: 15, color: "#FFB547" },
      { label: "Arkansas LLC franchise tax", v: 12.50, color: "#FF7A7A" },
      { label: "Domain name", v: 1.83, color: "#A7B5CA" }
    ],
    ads: 30.68, cpc: 0.59, clicks: 52, hosting: 0,   // ACTUAL (Actuals sheet)
    smith: { price: 300, calls: 30 }   // EXTERNAL: smith.ai/pricing, Starter, Dec 2 2026 (the deck's $292.50 is an old listing)
  };
  var EXAMPLE = { booked: 4, job: 180, rate: 0.10 };   // made-up example numbers, shown with an Example tag

  function usd(v, dp) {
    var d = dp == null ? (Math.round(v * 100) % 100 === 0 ? 0 : 2) : dp;
    return "$" + Number(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }
  function f0(v) { return usd(v, 0); }
  function f2(v) { return usd(v, 2); }
  function fa(v) { return usd(v); }
  function h(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }

  var SLIDES = [];

  /* 1. revenue streams */
  SLIDES.push({
    kick: "Revenue streams", dur: 11500, fs: 1.08,
    head: "Five ways to <em>buy from us</em>.",
    sub: "The free check-up gets us in the door. The monthly plan is the main money.",
    build: function (el, c, M) {
      var D = M.data;
      el.appendChild(h('<div class="rs">' +
        '<div class="path" style="--n:3">' +
        '<svg class="wire" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true"><line x1="6" y1="2" x2="94" y2="2"/></svg>' +
        '<div class="stn rv" data-k="1"><span class="lbl">1 · Way in</span><span class="t">Free admin check-up</span><span class="p money">$0</span><span class="d">30 minutes, then an Admin Map of the top 3 tasks.</span></div>' +
        '<div class="stn rv" data-k="2"><span class="lbl">2 · Prove it</span><span class="t">Pilot month</span><span class="p money" id="p2">$0</span><span class="d">One or two tasks for one month.</span></div>' +
        '<div class="stn rv" data-k="3"><span class="lbl">3 · Main stream</span><span class="t">Monthly plan</span><span class="p money"><span id="p3">$0</span><small> a month</small></span><span class="d">Two tasks, a person checks every draft. Three sizes.</span></div>' +
        '</div>' +
        '<div class="extras">' +
        '<div class="xc rv" data-k="4"><span class="t">AI builds</span><span class="d">Text-back, phone answering, review system. Can roll into the monthly plan.</span><span class="q">Quoted per job</span></div>' +
        '<div class="xc rv" data-k="5"><span class="t">AI starter workshop</span><span class="d">A half day for the owner and staff.</span><span class="q">Quoted per job</span></div>' +
        '</div>' +
        '<p class="foot rv" id="ft"><span class="pill assume">Assumed prices</span> Nobody has paid yet. Month to month, no cancellation fee.</p>' +
        '</div>'));
      c.on(150, '[data-k="1"]');
      c.on(1200, '[data-k="2"]'); c.count(1300, el.querySelector("#p2"), D.pilot, 700, f0);
      c.on(2300, '[data-k="3"]'); c.count(2400, el.querySelector("#p3"), D.price, 800, f0);
      c.at(3500, function () { el.querySelector('[data-k="3"]').classList.add("hot"); });
      c.on(4500, '[data-k="4"]'); c.on(5400, '[data-k="5"]');
      c.on(6600, "#ft");
    }
  });

  /* 2. one client, one month */
  SLIDES.push({
    kick: "One client, one month", dur: 11500,
    head: "Where one client's <em>$299</em> goes.",
    sub: "Our time and tools come out first. About 72% is left.",
    build: function (el, c, M) {
      var D = M.data, max = D.price, labor = D.hours * D.rate;
      function pct(v) { return (v / max * 100).toFixed(3) + "%"; }
      var cols = [
        { cls: "b-price", bottom: 0, hgt: D.price, val: D.price, sign: "", lab: "Price", sm: "a month" },
        { cls: "b-cost", bottom: D.price - labor, hgt: labor, val: labor, sign: "-", lab: "Our checking", sm: D.hours + " h x $" + D.rate },
        { cls: "b-cost", bottom: D.price - labor - D.ai, hgt: D.ai, val: D.ai, sign: "-", lab: "AI tools", sm: "$200 plan / 15" },
        { cls: "b-cost", bottom: D.margin, hgt: D.fee, val: D.fee, sign: "-", lab: "Card fee", sm: "2.9% + 30c" },
        { cls: "b-left", bottom: 0, hgt: D.margin, val: D.margin, sign: "", lab: "Left over", sm: "per client" }
      ];
      var wrap = h('<div class="wf"><div class="wf-chart" style="--n:5"></div><div class="side"></div></div>');
      var ch = wrap.firstChild;
      cols.forEach(function (k, i) {
        var col = h('<div class="wf-col"><div class="wf-bar ' + k.cls + '"></div><div class="wf-val money"></div><div class="wf-lab">' + k.lab + '<small>' + k.sm + '</small></div></div>');
        var bar = col.querySelector(".wf-bar"), val = col.querySelector(".wf-val");
        bar.style.bottom = pct(k.bottom); bar.style.height = "max(3px, " + pct(k.hgt) + ")";
        val.style.bottom = "calc(" + pct(k.bottom + k.hgt) + " + 6px)";
        if (k.sign) val.style.color = "var(--red)"; if (i === 4) val.style.color = "var(--green)";
        ch.appendChild(col);
        var t0 = 250 + i * 1200;
        c.on(t0, bar); c.on(t0 + 200, val);
        c.count(t0 + 200, val, k.val, 600, function (v) { return (k.sign ? "-" : "") + (Math.abs(v - k.val) < .005 ? fa(k.val) : f0(v)); });
      });
      wrap.lastChild.innerHTML =
        '<p class="eq rv" id="s1"><b>' + fa(D.price) + '</b> price</p>' +
        '<p class="eq rv" id="s2">- <b>' + fa(labor) + '</b> our time</p>' +
        '<p class="eq rv" id="s3">- <b>' + fa(D.ai + D.fee) + '</b> tools and fees</p>' +
        '<p class="bigline rv" id="s4">= <span class="g">' + fa(D.margin) + '</span> left</p>' +
        '<p class="foot rv" id="s5"><span class="pill assume">Assumption</span> A guess until a client pays.</p>' +
        '<p class="foot rv" id="s6"><span class="pill ext">Compare</span> Smith.ai live receptionists: ' + f0(D.smith.price) + ' a month for ' + D.smith.calls + ' calls.</p>';
      el.appendChild(wrap);
      c.on(300, "#s1"); c.on(1500, "#s2"); c.on(2700, "#s3"); c.on(5300, "#s4"); c.on(6400, "#s5"); c.on(7300, "#s6");
    }
  });

  /* 3. costs and break-even */
  SLIDES.push({
    kick: "Costs", dur: 12500, fs: 1.12,
    head: "What it costs, and <em>two clients cover it</em>.",
    sub: "What we really spent, the bills we would carry, and the break-even.",
    build: function (el, c, M) {
      var D = M.data, items = D.fixedItems;
      var tot = items.reduce(function (s, x) { return s + x.v; }, 0);
      var wrap = h('<div class="costs">' +
        '<div class="box rv" id="cA"><h4>Spent so far <span class="pill actual">Actual</span></h4>' +
        '<div class="stat"><span class="k">Ads<small>two test ads</small></span><span class="v money" id="a1">$0</span></div>' +
        '<div class="stat"><span class="k">Per click<small>' + D.clicks + ' clicks</small></span><span class="v money" id="a2">$0</span></div>' +
        '<div class="stat"><span class="k">Hosting<small>GitHub Pages</small></span><span class="v money" id="a3">$0</span></div></div>' +
        '<div class="box rv" id="cB"><h4>Monthly bills <span class="pill assume">Assumed</span></h4><div class="stack" id="stk"></div><div class="legend" id="lg"></div>' +
        '<div class="total rv" id="tt"><span>Total</span><span class="v money" id="tv">$0</span></div></div></div>');
      el.appendChild(wrap);
      var stk = wrap.querySelector("#stk"), lg = wrap.querySelector("#lg");
      items.forEach(function (x, i) {
        var seg = document.createElement("i"); seg.style.background = x.color; stk.appendChild(seg);
        var row = h('<div class="rv"><s style="background:' + x.color + '"></s><span>' + x.label + '</span><b class="money">' + fa(x.v) + '</b></div>'); lg.appendChild(row);
        var t = 2900 + i * 420;
        c.at(t, function () { seg.style.width = (x.v / tot * 100).toFixed(3) + "%"; row.classList.add("on"); });
      });
      c.on(150, "#cA");
      c.count(400, wrap.querySelector("#a1"), D.ads, 700, f2);
      c.count(1100, wrap.querySelector("#a2"), D.cpc, 600, f2);
      c.count(1800, wrap.querySelector("#a3"), D.hosting, 200, f0);
      c.on(2400, "#cB");
      var tT = 2900 + items.length * 420 + 200;
      c.on(tT, "#tt"); c.count(tT, wrap.querySelector("#tv"), tot, 700, function (v) { return f2(v) + " a month"; });
      el.appendChild(h('<div class="be-banner rv" id="be"><span class="big2">Break-even: <b>' + D.breakEven + ' clients</b></span>' +
        '<span class="eq2">' + fa(D.fixed) + ' bills / ' + fa(D.perClientBE) + ' per client = ' + (D.fixed / D.perClientBE).toFixed(2) + '</span>' +
        '<span class="pill assume">On paper</span></div>'));
      c.on(tT + 1300, "#be");
    }
  });

  /* 4. growth levers */
  SLIDES.push({
    kick: "Room to grow", dur: 10500, fs: 1.3,
    head: "Where it <em>could grow</em>.",
    sub: "Ideas, not tested yet.",
    build: function (el, c) {
      var cards = [
        { ico: "%", t: "Pay on results", d: "A small base fee plus a cut of the new jobs we help book.", m: "Next slide" },
        { ico: "1→12", t: "Builds become monthly", d: "A one-time AI build rolls into the monthly plan.", m: "One-time to recurring" },
        { ico: "S·M·L", t: "Move up a size", d: "Owners add tasks as trust grows.", m: "Same client, bigger plan" },
        { ico: "1,300+", t: "Supplier offices", d: "NWA is home to 1,300+ Walmart suppliers, all heavy on paperwork.", m: "Stat: Fortune, June 2024" }
      ];
      var g = h('<div class="grow" style="--n:4"></div>');
      cards.forEach(function (k, i) {
        var n = h('<div class="gcard rv"><span class="ico">' + k.ico + '</span><span class="t">' + k.t + '</span><span class="d">' + k.d + '</span><span class="m">' + k.m + '</span></div>');
        g.appendChild(n); c.on(250 + i * 1200, n);
      });
      el.appendChild(g);
      c.at(5400, function () { g.firstChild.classList.add("hot"); });
    }
  });

  /* 5. pay on results */
  SLIDES.push({
    kick: "Growth idea: pay on results", dur: 12500, fs: 1.25,
    head: "We earn more when <em>the shop earns more</em>.",
    sub: "Booking apps already charge shops this way.",
    build: function (el, c, M) {
      var EX = M.example, sales = EX.booked * EX.job, cut = sales * EX.rate;
      var w = h('<div class="cmw">' +
        '<div class="norm rv" id="n0"><span class="pill ext">Already normal</span>' +
        '<span class="chip rv" id="n1"><b>Booksy</b> 30% of a new client\'s first visit, up to $100</span>' +
        '<span class="chip rv" id="n2"><b>Fresha</b> 20% of a new client\'s first visit</span></div>' +
        '<div class="cm" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
        '<div class="step rv" id="x2"><span class="lbl">Extra jobs booked by our text-back</span><span class="v money" id="v2">0</span></div>' +
        '<div class="step rv" id="x3"><span class="lbl">Average first job</span><span class="v money" id="v3">$0</span></div>' +
        '<div class="step rv" id="x4"><span class="lbl">New sales for the shop</span><span class="v money" id="v4" style="color:var(--green)">$0</span></div>' +
        '</div>' +
        '<div class="split rv" id="x5"><div class="bar2"><i id="k1" style="background:var(--green)"></i><i id="k2" style="background:var(--violet)"></i></div><div class="who" id="who"></div></div>' +
        '<p class="foot rv" id="x6"><span class="pill idea">Example</span> Made-up numbers. We would count only bookings we can track, and keep a small base fee.</p>' +
        '</div>');
      el.appendChild(w);
      c.on(150, "#n0"); c.on(300, "#n1"); c.on(900, "#n2");
      c.on(2000, "#x2"); c.count(2100, w.querySelector("#v2"), EX.booked, 500, function (v) { return String(Math.round(v)); });
      c.on(3000, "#x3"); c.count(3100, w.querySelector("#v3"), EX.job, 600, f0);
      c.on(4000, "#x4"); c.count(4100, w.querySelector("#v4"), sales, 700, f0);
      c.on(5300, "#x5");
      c.at(5500, function () {
        var a = w.querySelector("#k1"), b = w.querySelector("#k2");
        a.style.width = ((1 - EX.rate) * 100) + "%"; b.style.width = (EX.rate * 100) + "%";
        a.textContent = "Shop keeps " + f0(sales - cut); b.textContent = Math.round(EX.rate * 100) + "%";
        w.querySelector("#who").innerHTML = "We earn <b style='color:var(--violet)'>" + f0(cut) + "</b><br>on top of the base fee";
      });
      c.on(7300, "#x6");
    }
  });

  window.RHMoney = { data: DATA, slides: SLIDES, example: EXAMPLE };
})();
