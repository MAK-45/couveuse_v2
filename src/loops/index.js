// The loops (an entry from rest, the loop for as long as nothing else is asked, an exit back to rest): their catalogue, in
// the order of their cards in Vivre, and the loops tab's effect, which plays the one o.loop names. To add a loop: copy
// _template.js, then list it here.
import { family } from "./_loop.js";
import { fiche as sleep } from "./sleep.js";
import { fiche as magic } from "./magic.js";
import { fiche as walk } from "./walk.js";
import { fiche as run } from "./run.js";

import { fiche as butterfly } from "./butterfly.js";
import { fiche as mirror } from "./mirror.js";
import { fiche as juggle } from "./juggle.js";
import { fiche as garden } from "./garden.js";
import { fiche as kite } from "./kite.js";
import { fiche as shoal } from "./shoal.js";
import { fiche as stars } from "./stars.js";
import { fiche as island } from "./island.js";

export const LOOPS = [sleep, magic, butterfly, mirror, juggle, garden, kite, shoal, stars, island, walk, run];
export const { meta, drawBack, draw, total, gaitOf } = family(LOOPS);
