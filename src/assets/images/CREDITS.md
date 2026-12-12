# Image credits & status

**All images in this folder are PLACEHOLDERS.** None of them show MORINO
garments, campaigns, people or boutiques.

- Source: Unsplash (https://unsplash.com/license), free for commercial use.
- Treatment: converted to a warm monochrome (black #090909 → ivory #E8E4DC)
  so the placeholder set reads as one consistent system.
- On the site, each placeholder carries a small "Placeholder image" tag while
  `site.showPlaceholderBadges` is `true` (src/config/site.ts).

## Replacing with official MORINO photography

1. Export images at ~2400px on the long edge (JPG, sRGB). Astro generates the
   responsive AVIF/WebP sizes automatically at build time.
2. Overwrite the file with the same name, or add a new file and point the entry
   in `src/data/images.ts` to it.
3. Update its `alt` text and set `placeholder: false`.
4. Store photographs: `interiors/` (and update `image` in `src/config/site.ts`).

## Source list (file → Unsplash CDN id → original size)

| File | Unsplash photo id | Original |
| --- | --- | --- |
| men/men-01.jpg | photo-1617127365659-c47fa864d8bc | 1920x2880 |
| men/men-02.jpg | photo-1506634572416-48cdfe530110 | 2400x3624 |
| men/men-03.jpg | photo-1488161628813-04466f872be2 | 2400x3000 |
| men/men-04.jpg | photo-1507679799987-c73779587ccf | 2400x1600 |
| men/men-05.jpg | photo-1520975954732-35dd22299614 | 2400x3601 |
| men/men-06.jpg | photo-1487222477894-8943e31ef7b2 | 2400x2817 |
| men/men-07.jpg | photo-1492288991661-058aa541ff43 | 2400x3600 |
| men/men-08.jpg | photo-1548126032-079a0fb0099d | 2400x3600 |
| men/men-09.jpg | photo-1617114919297-3c8ddb01f599 | 2000x3000 |
| men/men-10.jpg | photo-1552374196-1ab2a1c593e8 | 2400x3600 |
| women/women-01.jpg | photo-1524504388940-b1c1722653e1 | 2400x3600 |
| women/women-02.jpg | photo-1539533018447-63fcce2678e3 | 2400x3600 |
| women/women-03.jpg | photo-1485968579580-b6d095142e6e | 2400x3610 |
| women/women-04.jpg | photo-1544022613-e87ca75a784a | 2400x3600 |
| women/women-05.jpg | photo-1566174053879-31528523f8ae | 2400x3419 |
| women/women-06.jpg | photo-1531746020798-e6953c6e8e04 | 2400x3000 |
| women/women-07.jpg | photo-1529139574466-a303027c1d8b | 2400x3600 |
| women/women-08.jpg | photo-1550928431-ee0ec6db30d3 | 1969x2953 |
| details/detail-01.jpg | photo-1551028719-00167b16eac5 | 2400x3200 |
| details/detail-02.jpg | photo-1544441893-675973e31985 | 2400x1600 |
| details/detail-03.jpg | photo-1591047139829-d91aecb6caea | 2400x3200 |
| details/detail-04.jpg | photo-1490114538077-0a7f8cb49891 | 2400x1600 |
| interiors/interior-01.jpg | photo-1441986300917-64674bd600d8 | 2400x1602 |
| interiors/interior-02.jpg | photo-1445205170230-053b83016050 | 2400x1600 |
| interiors/interior-03.jpg | photo-1512436991641-6745cdb1723f | 2400x1601 |
| interiors/interior-04.jpg | photo-1558769132-cb1aea458c5e | 2400x1800 |
| interiors/interior-05.jpg | photo-1567401893414-76b7b1e5a7a5 | 2400x1600 |
| morocco/morocco-01.jpg | photo-1597212618440-806262de4f6b | 2400x1596 |
| morocco/morocco-02.jpg | photo-1539020140153-e479b8c22e70 | 2400x1599 |
| morocco/morocco-03.jpg | photo-1489749798305-4fea3ae63d43 | 2400x1606 |
