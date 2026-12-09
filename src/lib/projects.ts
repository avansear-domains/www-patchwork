// Portfolio projects. Each lives in src/content/projects/<slug>.ts and is registered here.
// Images live in R2 under work/<slug>/; their sizes are in src/content/media.json.
import type { Project } from "@/lib/project-types";
import { byteClub } from "@/content/projects/byte-club";
import { cdh24 } from "@/content/projects/cdh-24";
import { cdk24 } from "@/content/projects/cdk-24";
import { cdlko } from "@/content/projects/cdlko";
import { codedayBottle } from "@/content/projects/codeday-bottle";
import { rmGuide } from "@/content/projects/rm-guide";
import { skybound } from "@/content/projects/skybound";
import { eeb375 } from "@/content/projects/eeb-375";
import { glowrift } from "@/content/projects/glowrift";
import { nuclear } from "@/content/projects/nuclear";
import { si303 } from "@/content/projects/si-303";
import { si350 } from "@/content/projects/si-350";
import { si394 } from "@/content/projects/si-394";
import { stardewGur } from "@/content/projects/stardew-gur";
import { umGpt } from "@/content/projects/um-gpt";
import { colorGrid } from "@/content/projects/color-grid";
import { plasterMoulds } from "@/content/projects/plaster-moulds";
import { worstRemote } from "@/content/projects/worst-remote";
import { myFonts } from "@/content/projects/my-fonts";
import { foamCore } from "@/content/projects/foam-core";
import { dreamerInDisorder } from "@/content/projects/dreamer-in-disorder";
import { addictionVideo } from "@/content/projects/addiction-video";
import { deceptionGame } from "@/content/projects/deception-game";
import { randomMusicProject } from "@/content/projects/random-music-project";
import { ogWebsite } from "@/content/projects/og-website";

export const projects: Project[] = [eeb375, glowrift, stardewGur, si303, si350, nuclear, si394, umGpt, byteClub, cdh24, cdk24, cdlko, codedayBottle, rmGuide, skybound, colorGrid, plasterMoulds, worstRemote, myFonts, foamCore, dreamerInDisorder, addictionVideo, deceptionGame, randomMusicProject, ogWebsite].sort((a, b) => b.year - a.year);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
