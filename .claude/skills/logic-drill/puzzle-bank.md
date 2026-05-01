# Logic Puzzle Bank

Drill questions for interview prep. Three families: **geometric/probability**, **Fermi estimation**, **product-sense**.

Each entry: question · family · trap · worked solution · source.

---

## Geometric / Probability

### G1. Dartboard inner 50%
**Q:** I throw a dart and always hit the board. Assume uniform distribution over the area. What's the probability the dart lands in the inner 50% of the board by radius?
**Trap:** Gut says 50% — but area scales with r², not r.
**Solution:** Inner circle radius = R/2. Area = π(R/2)² = πR²/4. Ratio = 1/4 = **25%**.
**Framework cue:** State assumption (uniform over area, always hits), then compute.
**Source:** PrepLeague interview ~2022, missed.

### G2. Inner 50% by area
**Q:** Same dart, same uniform assumption. What radius defines the inner 50% by *area*?
**Trap:** Symmetric to G1 — students reach for R/2.
**Solution:** π·r² / π·R² = 0.5 → r = R/√2 ≈ **0.707·R**.
**Framework cue:** Recognize the inverse of G1.

### G3. Two random points on a stick
**Q:** Break a stick at two uniformly random points. What's the probability the three pieces can form a triangle?
**Trap:** Most guess 1/2. Real answer is 1/4.
**Solution:** Triangle inequality requires no piece > 1/2. Geometric/integration argument over the unit square gives **1/4**.
**Framework cue:** Identify constraint (triangle inequality), then count favorable region.

### G4. Birthday paradox
**Q:** In a room of 23 people, what's the probability at least two share a birthday?
**Trap:** Gut says low (23/365 ≈ 6%). Actual ~50%.
**Solution:** P(no shared) = 365/365 · 364/365 · ... · 343/365 ≈ 0.493. So P(shared) ≈ **50.7%**.
**Framework cue:** Compute the *complement* when "at least one" appears.

### G5. Monty Hall
**Q:** Three doors. Car behind one, goats behind two. You pick door 1. Host (who knows) opens door 3, revealing a goat. Switch or stay?
**Trap:** Feels 50/50 after the reveal.
**Solution:** **Switch** — wins 2/3 of the time. Your initial pick had P=1/3; the remaining unopened door inherits the other 2/3.
**Framework cue:** Information from the host's *forced* choice updates the posterior.

### G6. Coin flip streaks
**Q:** Flip a fair coin 10 times. What's the probability of getting at least one streak of 4+ heads in a row?
**Trap:** Inclusion-exclusion is messy; people guess too low.
**Solution:** ~24% (via recursion or simulation). Acceptable interview answer: "I'd estimate 20-30% — streak probabilities compound faster than people expect; I'd validate with a quick recursion."
**Framework cue:** When exact math is hard, give a justified range.

---

## Fermi Estimation

### F1. Piano tuners in Chicago
**Q:** How many piano tuners work in Chicago?
**Trap:** Skipping the decomposition.
**Solution sketch:**
- Chicago population ~3M, ~1M households
- ~5% own a piano → 50k pianos
- Pianos tuned ~once/year → 50k tunings/year
- A tuner does ~3/day · 200 days = 600/year
- 50,000 / 600 ≈ **80-100 tuners**
**Framework cue:** Decompose to ~4 numbers, state each assumption, multiply.

### F2. Starbucks revenue per UK store
**Q:** What's annual revenue for a typical UK high-street Starbucks?
**Solution sketch:**
- Open ~14h/day, ~360 days = ~5,000 hours
- Avg ~30 customers/hour (peaks higher, mornings)
- Avg ticket £5
- 30 · 5 · 5,000 = **£750k/year** (range: £500k-£1.2M)
**Framework cue:** Time × throughput × ticket. State peak/off-peak split if pressed.

### F3. Weight of all the water in the Mediterranean
**Q:** Roughly how much water is in the Mediterranean Sea, in tonnes?
**Solution sketch:**
- Area ~2.5M km² = 2.5×10¹² m²
- Avg depth ~1.5km = 1,500m
- Volume ~3.75×10¹⁵ m³
- 1 m³ water = 1 tonne → **~3.7×10¹⁵ tonnes**
**Framework cue:** Geometry → volume → density.

### F4. Daily Uber rides in London
**Q:** Roughly how many Uber rides happen in London per day?
**Solution sketch:**
- London ~9M people, ~6M adults
- Maybe 15% are active Uber users → ~900k
- Avg user takes ~1 ride/week → ~130k rides/day on average
- Round to **100k-200k rides/day**
**Framework cue:** TAM → penetration → frequency.

### F5. Annual CO2 from a single passenger flight LHR→JFK
**Q:** Roughly how many tonnes of CO2 does a one-way LHR-JFK flight emit per passenger?
**Solution sketch:**
- ~5,500 km · ~80g CO2/passenger-km (industry avg) ≈ 440 kg
- Round to **~0.4-0.5 tonnes per passenger**
**Framework cue:** Distance × emission factor. Acceptable to say "I don't know the factor — call it ~100g/km for a wide-body."

---

## Product-Sense Cases

### P1. Measure success of a "Save for later" feature on a marketplace
**Q:** Wallapop just launched "Save for later." How would you measure success?
**Framework:** User → Job → Metrics → Tradeoffs.
**Strong answer skeleton:**
- *User:* browsers not ready to buy; high-intent buyers comparing items
- *Job to be done:* reduce friction in returning to consider/purchase
- *North-star:* % of saves → purchase within 30 days
- *Supporting:* save rate per active user, return-visit rate from save, time-to-purchase delta
- *Guardrail:* doesn't cannibalize immediate-checkout; doesn't inflate inventory ghosting
**Trap:** Listing 12 metrics with no user model. State the user first.

### P2. Decline in DAU
**Q:** Monzo's DAU dropped 8% week-on-week. How do you investigate?
**Framework:** Segment → External → Internal → Hypotheses → Test.
**Strong answer skeleton:**
- Segment: by cohort, region, OS, app version, user tenure
- External: market events, competitor launches, holidays, outages
- Internal: recent releases, A/B tests, push-notification changes, auth changes
- Form 2-3 hypotheses, rank by likelihood × impact
- Validate the top one with the cheapest signal (logs, support tickets)
**Trap:** Jumping to "it's a bug" without segmentation.

### P3. Build vs buy
**Q:** Should we build our own customer support agent or use an off-the-shelf vendor?
**Framework:** Strategic moat? · TCO over 3y · Time-to-value · Switching cost
**Strong answer skeleton:**
- If support is core differentiator → bias to build
- If commodity → buy and customize
- TCO: vendor cost vs eng FTEs (loaded) vs maintenance
- Hybrid: buy for tier-1, build the routing/orchestration layer
**Trap:** Treating it as a feature comparison rather than a strategic call.

### P4. Pricing change validation
**Q:** PM proposes raising price 20%. How do you validate before rollout?
**Framework:** Segment willingness-to-pay → A/B if possible → guardrails.
**Strong answer skeleton:**
- Cohort analysis on existing churn vs price sensitivity
- Limited geo or new-cohort A/B (don't test on existing — fairness/PR)
- Survey: van Westendorp pricing
- Guardrails: churn ceiling, NPS floor, support ticket volume
**Trap:** Proposing a test that breaks customer trust (price-discriminating existing users).

---

## Adding new puzzles

After a real interview, append using this template:

```
### [Family-letter][N]. [Short title]
**Q:** [exact question]
**Trap:** [the gotcha most people fall into]
**Solution:** [worked answer]
**Framework cue:** [the one habit this drills]
**Source:** [interview, date]
```
