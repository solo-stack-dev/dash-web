# Dashnut landing art

All 16 paintings were generated on 2026-12-22 with OpenAI's built-in imagegen tool (`image_gen.imagegen`). The tool did not report a model identifier or offer a pixel size control. Sizes below describe the delivered PNGs. The plain names are the preferred versions.

## References

Every call received these four local files in this order.

1. `D:/repos/dash/art/painted/splash/candidate-03-original.png`
2. `D:/repos/dash/art/painted/splash/candidate-01-original.png`
3. `D:/repos/dash-web/docs/art/app-icon-1024.png`
4. `C:/Users/peter/AppData/Local/Temp/claude/da9e576f000a6cbc/277ff2ec-fb9b-4520-a3f6-185c7d11e344/scratchpad/panel/chars.png`

The fourth path was a temporary reference sheet. The first image was also the edit target for both wide plates.

## Processing and checks

All cutouts used native alpha. No chroma backgrounds were needed. Sharp 0.35.6 processed the cutouts in memory. Alpha values use a scale of 0 to 255. For the solid subjects, values below 3 were set to 0 and values from 246 up were set to 255. The ghosts used the separate treatment described below. Each final cutout was inspected at full size on dark brown `#31190f` and bright sky blue `#7dd4ff`. The two backgrounds are absent from the files.

## Generation records

Each block contains the complete prompt sent to the tool. The reference numbers refer to the list above.

### plate-wide.png

2026-12-22 · OpenAI imagegen · References 1–4 · 1672 × 941 px · `transparent_background=false`

Copied the original PNG without changes.

```text
Precise object removal edit of image 1. 16:9 horizontal landscape, 3840x2160. Remove Dashnut COMPLETELY including every trace of tail, fur, glow and paws, naturally reconstruct sky, atmospheric distant mountain ridges and valley behind him. Absolutely no characters or animals. Preserve the existing painting as exactly as possible, including composition, left timber watermill, kites, autumn valley, frozen stone aqueduct and cascades, flower-shaped glass conservatory, lilies, sea, citadel with banners and low sun at right. Keep upper 60 percent calm open blue sky with soft clouds for later title placement, especially the center. Lower the distant mountain horizon slightly, keeping all landmarks, and make the middle sky particularly soft and spacious. Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### plate-wide-alt.png

2026-12-22 · OpenAI imagegen · References 1–4 · 1672 × 941 px · `transparent_background=false`

Copied the original PNG without changes.

```text
Precise object removal edit of image 1. 16:9 horizontal landscape, 3840x2160. Remove Dashnut COMPLETELY including every trace of tail, fur, glow and paws, naturally reconstruct sky, atmospheric distant mountain ridges and valley behind him. Absolutely no characters or animals. Preserve the existing painting as exactly as possible, including composition, left timber watermill, kites, autumn valley, frozen stone aqueduct and cascades, flower-shaped glass conservatory, lilies, sea, citadel with banners and low sun at right. Keep upper 60 percent calm open blue sky with soft clouds for later title placement, especially the center.  Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### plate-tall.png

2026-12-22 · OpenAI imagegen · References 1–4 · 941 × 1672 px · `transparent_background=false`

Copied the original PNG without changes.

```text
Recompose image 1 for a very tall 9:16 portrait phone wallpaper, 2160x3840. No animals or characters anywhere. Upper 55 percent must be uninterrupted open sky, deep blue overhead grading to warm gold near the horizon, quiet soft cloud wisps confined to sides, calm center for later typography. In the lower 45 percent stage the same five worlds stacked in depth along one winding turquoise river valley leading back to the sea. Timber watermill and turning wheel in autumn maple woods near left, red and teal ribbon kites soaring above it, ice-encrusted arched aqueduct with cascades, flower-shaped gold and glass conservatory with pink lilies on the right, and distant sunlit stone citadel with red banners on a coastal cliff by a low sun. Rich close foliage along bottom edge. Emphasize the S curve of the river glinting with sunlight as it recedes, with mist between successive layers of the world. Keep the kites low near the mill. Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### plate-tall-alt.png

2026-12-22 · OpenAI imagegen · References 1–4 · 941 × 1672 px · `transparent_background=false`

Copied the original PNG without changes.

```text
Recompose image 1 for a very tall 9:16 portrait phone wallpaper, 2160x3840. No animals or characters anywhere. Upper 55 percent must be uninterrupted open sky, deep blue overhead grading to warm gold near the horizon, quiet soft cloud wisps confined to sides, calm center for later typography. In the lower 45 percent stage the same five worlds stacked in depth along one winding turquoise river valley leading back to the sea. Timber watermill and turning wheel in autumn maple woods near left, red and teal ribbon kites soaring above it, ice-encrusted arched aqueduct with cascades, flower-shaped gold and glass conservatory with pink lilies on the right, and distant sunlit stone citadel with red banners on a coastal cliff by a low sun. Rich close foliage along bottom edge.  Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### squirrel-glide.png

2026-12-22 · OpenAI imagegen · References 1–4 · 1846 × 923 px · `transparent_background=true`

Applied the solid subject alpha cleanup. Added 36 transparent pixels on each side and 18 above and below the 1774 × 887 image.

```text
Isolate the exact flying squirrel from image 1 as one full-body cutout on true transparent alpha, wide landscape canvas, no scene, shadow or graphic outline. Match his likeness precisely. Dashnut glides RIGHT, viewed slightly from below, one front paw reaching to the right, other spread out towards us, both hind feet trailing, golden cream furry gliding membrane stretched wide between wrists and ankles, one enormous bushy black tail streaming left. Four clear small animal paws, two rounded ears with warm orange insides, black fur, huge ivory eyes with shiny dark pupils looking right, determined brow, short warm muzzle, cheeky open grin with two incisors. No human hands, clothing or accessories. Warm golden rim light from the right, fine brushstrokes along silhouette. Keep whole body including all fur and paws inside frame with margin all around.  Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### squirrel-glide-alt.png

2026-12-22 · OpenAI imagegen · References 1–4 · 1846 × 923 px · `transparent_background=true`

Applied the solid subject alpha cleanup. Added 36 transparent pixels on each side and 18 above and below the 1774 × 887 image.

```text
Isolate the exact flying squirrel from image 1 as one full-body cutout on true transparent alpha, wide landscape canvas, no scene, shadow or graphic outline. Match his likeness precisely. Dashnut glides RIGHT, viewed slightly from below, one front paw reaching to the right, other spread out towards us, both hind feet trailing, golden cream furry gliding membrane stretched wide between wrists and ankles, one enormous bushy black tail streaming left. Four clear small animal paws, two rounded ears with warm orange insides, black fur, huge ivory eyes with shiny dark pupils looking right, determined brow, short warm muzzle, cheeky open grin with two incisors. No human hands, clothing or accessories. Warm golden rim light from the right, fine brushstrokes along silhouette. Keep whole body including all fur and paws inside frame with margin all around. Use the broad membrane and dynamic bank of image 2 with the face of image 1. Elegant upturned tail tip. Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### ghost-glide.png

2026-12-22 · OpenAI imagegen · References 1–4 · 1846 × 923 px · `transparent_background=true`

To let the background show through the amber body while preserving pale highlights, multiplied alpha by `0.77 + 0.22 * max(0, (blue - 100) / 155)`, cleared results below 3 and rounded the rest. Added 36 transparent pixels on each side and 18 above and below the 1774 × 887 image.

```text
Paint one single full body golden ghost of the flying squirrel from image 1, isolated on real transparent alpha. Wide landscape. Body gliding RIGHT but head turned BACK over shoulder, muzzle points LEFT, both eyes looking LEFT at his pursuer, mischievous teasing grin. Tail streams far left, head on the right, one front paw extended far right while the other reaches out toward viewer, both hind feet trail, membrane stretched wide between wrists and ankles. Same proportions, two rounded ears, huge shining eyes as pale gold shapes with gleaming amber pupils on the LEFT, short muzzle, two incisors, one bushy flowing tail, four small animal paws. His entire form is translucent glowing golden light, luminous amber body with pale gold contours, soft inner glow and fine painted fur, including the tail. No black fur. No clothes or human hands. Leave generous transparent margins around all fur and paws, no environment or ground or cast shadow.  Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### ghost-glide-alt.png

2026-12-22 · OpenAI imagegen · References 1–4 · 1846 × 923 px · `transparent_background=true`

To let the background show through the amber body while preserving pale highlights, multiplied alpha by `0.77 + 0.22 * max(0, (blue - 100) / 155)`, cleared results below 3 and rounded the rest. Added 36 transparent pixels on each side and 18 above and below the 1774 × 887 image.

```text
Paint one single full body golden ghost of the flying squirrel from image 1, isolated on real transparent alpha. Wide landscape. Body gliding RIGHT but head turned BACK over shoulder, muzzle points LEFT, both eyes looking LEFT at his pursuer, mischievous teasing grin. Tail streams far left, head on the right, one front paw extended far right while the other reaches out toward viewer, both hind feet trail, membrane stretched wide between wrists and ankles. Same proportions, two rounded ears, huge shining eyes as pale gold shapes with gleaming amber pupils on the LEFT, short muzzle, two incisors, one bushy flowing tail, four small animal paws. His entire form is translucent glowing golden light, luminous amber body with pale gold contours, soft inner glow and fine painted fur, including the tail. No black fur. No clothes or human hands. Leave generous transparent margins around all fur and paws, no environment or ground or cast shadow. Bank slightly up to the right, belly seen from below. Turn head to the viewer with an exaggerated leftward sideways glance, eyes tracking the tail tip. Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### foreground-leaves.png

2026-12-22 · OpenAI imagegen · References 1–4 · 2172 × 724 px · `transparent_background=true`

Applied the solid subject alpha cleanup and set the entire bottom row to opaque.

```text
Ultra wide horizontal 3:1 transparent PNG foreground overlay. A continuous shallow bank of very near, slightly out of focus foliage filling the entire bottom edge from corner to corner. Low across the center like a shallow U, taller at both sides. Red and copper maple foliage over a weathered timber mill beam at far left, small frost-dusted blue grey stones and ferns low in middle, pink lilies and glossy green leaves at right. Warm golden backlight. Entire area ABOVE this strip is transparent alpha. Foreground only, extends off the bottom and sides in full bleed. No gaps in bottom row. No horizon, sky, background, landscape, buildings, characters or animals.  Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### finale-wide.png

2026-12-22 · OpenAI imagegen · References 1–4 · 1672 × 941 px · `transparent_background=false`

Copied the original PNG without changes.

```text
Widescreen 16:9 horizontal landscape 3840x2160. Frame the pair together in the LOWER RIGHT third, the left spacious and calm. Emotional final scene in this exact world. Quiet moment after the race. At the end of a long weathered timber beam projecting out from the right, two small flying squirrels sit shoulder to shoulder seen directly from BEHIND, both gazing out at sunset, absolutely no faces visible. On left is black Dashnut with two small round ears, on right his identical ghost made entirely of translucent amber light, luminous pale gold rim, soft inner glow. One fluffy tail each, their two tails curl inward and touch. One little brown acorn resting on the wood between them. No clothing or accessories. Far below them the panorama from image 1 in sunset haze, mill, red ribbon kites, autumn valley, icy stone aqueduct, flower-shaped glass conservatory, distant sea and citadel with red banners. Deep orange, rose and violet sky, glowing low sun and reflected light on water. Keep upper half and especially upper left as serene open sky for later title, very subtle clouds only. Push the horizon lower to give the sky more space, with delicate violet twilight at the top. Silhouette both little figures against the sea. Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### finale-wide-alt.png

2026-12-22 · OpenAI imagegen · References 1–4 · 1672 × 941 px · `transparent_background=false`

Copied the original PNG without changes.

```text
Widescreen 16:9 horizontal landscape 3840x2160. Frame the pair together in the LOWER RIGHT third, the left spacious and calm. Emotional final scene in this exact world. Quiet moment after the race. At the end of a long weathered timber beam projecting out from the right, two small flying squirrels sit shoulder to shoulder seen directly from BEHIND, both gazing out at sunset, absolutely no faces visible. On left is black Dashnut with two small round ears, on right his identical ghost made entirely of translucent amber light, luminous pale gold rim, soft inner glow. One fluffy tail each, their two tails curl inward and touch. One little brown acorn resting on the wood between them. No clothing or accessories. Far below them the panorama from image 1 in sunset haze, mill, red ribbon kites, autumn valley, icy stone aqueduct, flower-shaped glass conservatory, distant sea and citadel with red banners. Deep orange, rose and violet sky, glowing low sun and reflected light on water. Keep upper half and especially upper left as serene open sky for later title, very subtle clouds only.  Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### finale-tall.png

2026-12-22 · OpenAI imagegen · References 1–4 · 941 × 1672 px · `transparent_background=false`

Copied the original PNG without changes.

```text
Vertical 9:16 phone wallpaper 2160x3840. Frame the pair together in the lower third, with quiet open sunset sky filling the top 60 percent. Emotional final scene in this exact world. Quiet moment after the race. At the end of a long weathered timber beam projecting out from the right, two small flying squirrels sit shoulder to shoulder seen directly from BEHIND, both gazing out at sunset, absolutely no faces visible. On left is black Dashnut with two small round ears, on right his identical ghost made entirely of translucent amber light, luminous pale gold rim, soft inner glow. One fluffy tail each, their two tails curl inward and touch. One little brown acorn resting on the wood between them. No clothing or accessories. Far below them the panorama from image 1 in sunset haze, mill, red ribbon kites, autumn valley, icy stone aqueduct, flower-shaped glass conservatory, distant sea and citadel with red banners. Deep orange, rose and violet sky, glowing low sun and reflected light on water. Keep upper half and especially upper left as serene open sky for later title, very subtle clouds only.  Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### squirrel-peek.png

2026-12-22 · OpenAI imagegen · References 1–4 · 1196 × 849 px · `transparent_background=true`

Applied the solid subject alpha cleanup and cropped the 1536 × 1024 image starting at (162, 51) to give the paws and chin a common straight baseline.

```text
Extract a crisp cutout on perfectly transparent PNG alpha, NO outer glow, NO halo, NO backdrop. One Dashnut the black flying squirrel peeking over an invisible horizontal line. Only his complete head with two small rounded orange inner ears and his two little dark brown front paws, hooked over the edge just below his cheeks. Straight horizontal cut at base. Direct front view, looking straight at viewer, friendly curious bright expression, huge round ivory eyes with dark glossy pupils, short warm cream muzzle, tiny brown nose, smile with two front incisors, dark fur with subtle warm highlights. Leave transparent margin around both ears and sides. No visible edge, no board, no shoulders, no body, no tail, no human hands or accessories. No lighting effects beyond the fur.  Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### leaf-1.png

2026-12-22 · OpenAI imagegen · References 1–4 · 512 × 512 px · `transparent_background=true`

Applied the solid subject alpha cleanup and reduced the 1254 × 1254 image to 512 × 512 with Sharp’s default Lanczos3 filter.

```text
A single floating autumn maple leaf from the mill in image 1, an isolated square game illustration with true transparent alpha. Just one leaf including its slim curved stem, fine veins and irregular pointed lobes, warm golden edge light, stylized brushwork. Fully inside canvas with breathing room all around. No characters, branches, other leaves, ground, shadows or scenery. Vermilion red, seen almost face on, main tip up and left, stem down right. Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### leaf-2.png

2026-12-22 · OpenAI imagegen · References 1–4 · 512 × 512 px · `transparent_background=true`

Applied the solid subject alpha cleanup and reduced the 1254 × 1254 image to 512 × 512 with Sharp’s default Lanczos3 filter.

```text
A single floating autumn maple leaf from the mill in image 1, an isolated square game illustration with true transparent alpha. Just one leaf including its slim curved stem, fine veins and irregular pointed lobes, warm golden edge light, stylized brushwork. Fully inside canvas with breathing room all around. No characters, branches, other leaves, ground, shadows or scenery. Burnished copper orange, strongly foreshortened side view as it tumbles, leaf tip right, stem to the left, gently curled. Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```

### leaf-3.png

2026-12-22 · OpenAI imagegen · References 1–4 · 512 × 512 px · `transparent_background=true`

Applied the solid subject alpha cleanup and reduced the 1254 × 1254 image to 512 × 512 with Sharp’s default Lanczos3 filter.

```text
A single floating autumn maple leaf from the mill in image 1, an isolated square game illustration with true transparent alpha. Just one leaf including its slim curved stem, fine veins and irregular pointed lobes, warm golden edge light, stylized brushwork. Fully inside canvas with breathing room all around. No characters, branches, other leaves, ground, shadows or scenery. Deep crimson red with copper tips, seen three quarters from the underside, stem up, leaf points down, twisted in the breeze. Image 1 is the primary reference for painterly finish, character, light and world. Image 2 is supporting key art, image 3 is the face reference, image 4 is for anatomy only. Keep the rich colour and luminous brushwork of the first image. No text, letters, logos, UI, borders, frames, signatures or watermarks. Highest available resolution.
```
