// Elementor section 66b6d865 (about us). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Image } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { MissionData } from './types';

const TITLES_IDS = [
  { title: '6e8bf6c0' },
  { title: '50f63f53' },
  { title: 'f1bb504' },
] as const;

const ITEMS_IDS = [
  { box: '7b5d4cb6', photo: '578979f6', box2: '38716193', title: '586727d7', title2: '1eb3ad5a' },
  { box: '2e52e7c5', photo: '3af5d80e', box2: '532095cd', title: '13ec8281', title2: '8c3e31f' },
] as const;

const PHOTOS_IDS = [
  { photo: '255803ad' },
  { photo: '45515854' },
  { photo: '472c4d5f' },
  { photo: '454ef5e4' },
  { photo: '4eaa7c52' },
  { photo: '3e3ae3ac' },
] as const;

const TITLES_2_IDS = [
  { title: '10c614df' },
  { title: '78d60b94' },
  { title: '150fd3a5' },
] as const;

const ITEMS_2_IDS = [
  { box: '7bd29658', title: '5d375fb3' },
  { box: '59e06f1b', title: '3e96b2ce' },
  { box: '1ae0337c', title: '48f014ee' },
  { box: '3c562080', title: '5c1410d6' },
  { box: '298a05bf', title: 'd90f1f3' },
] as const;

const ITEMS_3_IDS = [
  { box: '1741b6f8', box2: '8476f4', box3: '3d12aad4', box4: '9a9eac1', title: '3b47f23d', title2: '76e4a40a' },
  { box: 'cbdf7f3', box2: '7dc71032', box3: '149a207e', box4: '154a2f6c', title: '32544168', title2: 'b0c3096' },
  { box: '552ac095', box2: '5294df86', box3: '6c746ea', box4: '37ca5257', title: '797e3a01', title2: '555398e3' },
  { box: '6b99efe0', box2: '308fc435', box3: '27e528a3', box4: '147e2af', title: '2b8c09ed', title2: '1ced2a26' },
] as const;

export default function Mission({ s, c }: SectionProps<MissionData>) {
  return (
    <Box id="66b6d865" cls="e-con-full imkat-about-bento e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="699924d6" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Box id="1b7cd5f3" c={c}>
          <Box id="7d9d71f" cls="e-con-full imkat-ab-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="57a18d24" c={c}>
              <Box id="548eb108" settings='{"background_background":"classic"}' c={c}>
                <Heading id="42a189d5" d={s.title} c={c} />
              </Box>
              <Box id="9cd232c" settings='{"background_background":"classic"}' c={c}>
                <Heading id="53f46420" d={s.title2} c={c} />
              </Box>
            </Box>
            <Box id="38d5eead" c={c}>
              <Heading id="39727b39" d={s.title3} c={c} />
              <Heading id="4a911b92" cls="elementor-widget__width-initial" d={s.title4} c={c} />
            </Box>
          </Box>
          <Box id="1f4e2ad2" cls="e-con-full imkat-ab-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="73a77e37" c={c}>
              {s.titles.map((item, i) => {
                const id = TITLES_IDS[i]!;
                return (
                  <Heading key={id.title} id={id.title} d={item.title} c={c} />
                );
              })}
            </Box>
            <Box id="4799bd07" c={c}>
              {s.items.map((item, i) => {
                const id = ITEMS_IDS[i]!;
                return (
                  <Box key={id.box} id={id.box} c={c}>
                    <Image id={id.photo} eager={1} d={item.photo} c={c} />
                    <Box id={id.box2} c={c}>
                      <Heading id={id.title} d={item.title} c={c} />
                      <Heading id={id.title2} d={item.title2} c={c} />
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>
        <Box id="d324a3f" c={c}>
          <Box id="2fabb3f0" cls="e-con-full imkat-ab-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="e6f62f8" settings='{"position":"absolute"}' c={c}>
              {s.photos.map((item, i) => {
                const id = PHOTOS_IDS[i]!;
                return (
                  <Image key={id.photo} id={id.photo} cls="elementor-widget__width-initial" eager={i < 2 ? 1 : 0} d={item.photo} c={c} />
                );
              })}
            </Box>
            <Box id="17fc68d4" c={c}>
              <Box id="33011f1b" c={c}>
                <Heading id="19253cb" d={s.title5} c={c} />
                <Heading id="519404c1" d={s.title6} c={c} />
              </Box>
              <Box id="4162f59" settings='{"background_background":"classic"}' c={c}>
                <HtmlBlock id="6e2ef214" d={s.html} c={c} />
              </Box>
            </Box>
          </Box>
          <Box id="7e29f77d" cls="e-con-full imkat-ab-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            {s.titles2.map((item, i) => {
              const id = TITLES_2_IDS[i]!;
              return (
                <Heading key={id.title} id={id.title} d={item.title} c={c} />
              );
            })}
            <Heading id="2dbc55ab" cls="elementor-widget__width-initial" d={s.title7} c={c} />
            <Heading id="696b1916" d={s.title8} c={c} />
          </Box>
          <Box id="7c8cd024" cls="e-con-full imkat-ab-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="1fc9f93e" c={c}>
              <Heading id="4ae94b90" d={s.title9} c={c} />
              <Heading id="37c3471b" d={s.title10} c={c} />
            </Box>
            <Box id="4b6c5d79" c={c}>
              {s.items2.map((item, i) => {
                const id = ITEMS_2_IDS[i]!;
                return (
                  <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                    <Heading id={id.title} d={item.title} c={c} />
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>
        <Box id="375a5b94" cls="e-con-full imkat-ab-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Box id="3e655e22" c={c}>
            <Heading id="262e2dbc" d={s.title11} c={c} />
            <Heading id="3aa81d6d" d={s.title12} c={c} />
          </Box>
          <Box id="6b8134a4" c={c}>
            {s.items3.map((item, i) => {
              const id = ITEMS_3_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <Box id={id.box2} c={c}>
                    <Box id={id.box3} settings='{"background_background":"classic"}' c={c} />
                    <Box id={id.box4} settings='{"background_background":"classic"}' c={c} />
                  </Box>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Heading id={id.title2} d={item.title2} c={c} />
                </Box>
              );
            })}
            <Box id="7a410d60" c={c}>
              <Box id="752ee899" c={c}>
                <Box id="10aebe8c" settings='{"background_background":"classic"}' c={c} />
              </Box>
              <Heading id="5cdb59c0" d={s.title13} c={c} />
              <Heading id="73cdf24a" d={s.title14} c={c} />
            </Box>
          </Box>
          <HtmlBlock id="27ee946" d={s.html2} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
