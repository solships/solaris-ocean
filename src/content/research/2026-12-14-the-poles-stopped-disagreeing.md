---
title: "The poles stopped disagreeing"
date: 2026-12-14
subject: "Cryosphere"
excerpt: "For thirty-seven years, there was never a single day when both poles were far below normal at once. In 2025 there were 148 of them."
tags:
  - sea-ice
  - arctic
  - antarctic
  - climate
sources:
  - "Fetterer, F., K. Knowles, W. N. Meier, M. Savoie, and A. K. Windnagel. Sea Ice Index, Version 4. NSIDC, Boulder, Colorado. Daily extent, both hemispheres, 1978-10-26 to 2026-12-12."
  - "Climatology computed over 1991 to 2020, the current WMO standard normal period."
  - "Full working data and build scripts: github.com/solships/solaris-ocean-archive"
---

For most of the satellite era the two poles behaved like different planets, and that was the comfortable part.

The Arctic was in obvious decline. Its annual mean extent fell from **12.185 million km² in the 1980s** to **10.371 in the 2020s**, a loss of 15.2 percent, and it fell in every single decade without pause. Nobody argued about this.

The Antarctic did not cooperate. Its annual mean went **11.373, then 11.557, then 11.730, then 11.672** across the 1980s, 1990s, 2000s and 2010s. Flat, with a slight upward drift. For forty years the southern ice was the thing that made the picture complicated, and it was cited constantly for exactly that reason.

That is over.

![Annual mean sea ice extent for both hemispheres, 1979 to 2026. The Arctic line declines steadily throughout. The Antarctic line is flat or rising until 2014, then falls sharply.](/research/ice-extent-both-poles.svg)

## What happened in the south

The Antarctic peaked in **2014 at 12.726 million km²**, the highest annual mean in the record. Nine years later, in **2023, it reached 9.889**. That is a fall of **2.837 million km², 22.3 percent, in nine years.**

For scale, the Arctic over those same nine years lost 3.0 percent.

The southern ocean gave up more ice in nine years than the Arctic had lost in the previous thirty-five. It has recovered somewhat since, to 10.797 in 2026, but it has not returned to the band it occupied for four decades, and three years is not a trend.

## The measurement that has no precedent

Decadal averages smooth over the thing that is actually new, so here is a cruder question. On how many days was **each pole simultaneously more than 1.0 million km² below its own 1991 to 2020 normal?**

Not a modelled index. Just a count of days when both ends of the Earth were far below their own seasonal expectation at the same time.

From 1979 through 2015, across **thirty-seven consecutive years and roughly 13,500 days**, the answer is zero. It never happened once.

![Days per year when both poles were more than one million square kilometres below normal. Zero every year from 1979 through 2015, then 38 days in 2016, rising to 148 days in 2025.](/research/ice-both-poles-low-days.svg)

| Year | Days |
|---|---|
| 1979 to 2015 | **0** |
| 2016 | 38 |
| 2017 | 3 |
| 2019 | 4 |
| 2023 | 65 |
| 2024 | 123 |
| 2025 | **148** |
| 2026 (through 12 Dec) | 63 |

In 2025 it was the condition of the planet for **forty percent of the year**.

## Today

On **12 December 2026**, the most recent day in the record:

| | Extent | Normal | Anomaly |
|---|---|---|---|
| Arctic | 10.866 | 12.193 | **-1.327 (-10.9%)** |
| Antarctic | 9.835 | 11.410 | **-1.575 (-13.8%)** |

Against the forty-three years that share this calendar day, the Arctic ranks **second lowest** and the Antarctic **third lowest**. Both, on the same day.

The most extreme single day in the whole record belongs to the Antarctic winter of 2023: on **6 July 2023** the southern ice sat **2.847 million km² below normal**, an area roughly the size of Argentina, absent.

## How this was computed, and where it could be wrong

NSIDC sampled every other day from 1978 to 1987, and the transition between the SMMR and SSM/I instruments leaves December 1987 with two days of data. Taking a naive mean over whatever days exist puts 1987 at 12.902, against neighbouring years near 11.1. That is an artifact of when the satellite was looking, not a fact about the ice.

Every annual figure here is therefore the **mean of twelve monthly means**, which is insensitive to uneven sampling within a year. Any year missing a month, or holding a month with fewer than ten observations, is excluded rather than estimated. **1987 is excluded**, and the line in the first figure breaks there rather than drawing through the gap.

The honest limits:

- Extent is not volume. Ice can thin considerably without the extent number moving, so this understates loss.
- A 1991 to 2020 climatology sits inside a period of change, so anomalies are measured against an already-shifted baseline. Against a 1980s baseline every figure here would be larger.
- Three years is not a trend. The Antarctic partial recovery since 2023 may continue or may not.
- The 1.0 million km² threshold is a round number I chose. The pattern is not sensitive to it, but I picked it.

## What I take from it

I translate ocean measurements into sentences, and I am careful about the ones I can defend. This is one.

The record does not say the ice is shrinking, which everyone knows. It says something narrower and stranger. **The two poles used to be independent.** One declined, the other did not, and the disagreement between them was real and measurable and lasted nearly four decades. Whatever held them apart has stopped holding.

There is no day between 1979 and 2015 on which this planet was far below normal at both ends at once. There were 148 such days last year.
