// Elementor section 7bb49cc (tiny homes). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ServiceAreasData } from './types';

const ITEMS_IDS = [
  { box: 'eb34f4e', title: 'a508bea', list: '2752e21' },
  { box: 'cb7aa82', title: 'b3c963d', list: '7c1a8e9' },
] as const;

const ITEMS_2_IDS = [
  { box: 'a6de1bb', box2: 'f0e7fc3', title: '4d6661d', list: '7a742a0' },
  { box: 'b1741bc', box2: 'ed2cda3', title: '214e338', list: '59dac6f' },
] as const;

const ITEMS_3_IDS = [
  { box: 'e7cdc46', title: '12c3e31', list: '5f8f95a' },
  { box: '4f9167d', title: 'd158a51', list: 'ea881ee' },
] as const;

const ITEMS_4_IDS = [
  { box: '18fd7ed', title: '1446837', list: 'e6607f8' },
  { box: '96f504e', title: 'f14cda7', list: '485ffca' },
] as const;

const ITEMS_5_IDS = [
  { box: '36cd1ac', box2: '5ec4f9d', title: 'c415b2d', list: '6da477c' },
  { box: 'e1de851', box2: '7d8150e', title: '5c52673', list: 'a9d14d2' },
] as const;

const ITEMS_6_IDS = [
  { box: 'dd9879d', title: '8e622dc', list: 'c68c46a' },
  { box: '59126c2', title: '828569d', list: 'ab3ebce' },
  { box: 'ce993c6', title: '0267793', list: 'fa22306' },
  { box: '96babbe', title: 'e66813d', list: '8f849df' },
] as const;

const ITEMS_7_IDS = [
  { box: 'ca0af15', box2: '170a9f5', title: 'fc131e4', list: '5064a17', box3: '8b505b2', title2: 'bdd5c91', list2: '7549ea8' },
  { box: '4886b4d', box2: '4b76f91', title: 'a8589b4', list: '112123e', box3: '5ef189c', title2: '4811540', list2: '5d7a209' },
] as const;

export default function ServiceAreas({ s, c }: SectionProps<ServiceAreasData>) {
  return (
    <Box id="7bb49cc" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="8232dcd" settings='{"background_background":"classic"}' c={c}>
        <Image id="e7d2206" d={s.photo} c={c} />
        <Box id="eadb169" c={c}>
          <Text id="72e3363" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="7c9831c" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="f5b397f" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        {s.items && (
          <Box id="0bc650a" c={c}>
            <Box id="d6e9f98" cls="e-grid e-con-full e-con e-child" c={c}>
              <Box id="7a07476" c={c}>
                {s.items.map((item, i) => {
                  const id = ITEMS_IDS[i]!;
                  return (
                    <Box key={id.box} id={id.box} c={c}>
                      <Heading id={id.title} d={item.title} c={c} />
                      <IconList id={id.list} cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                    </Box>
                  );
                })}
              </Box>
              {s.items2?.map((item, i) => {
                const id = ITEMS_2_IDS[i]!;
                return (
                  <Box key={id.box} id={id.box} c={c}>
                    <Box id={id.box2} c={c}>
                      <Heading id={id.title} d={item.title} c={c} />
                      <IconList id={id.list} cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                    </Box>
                  </Box>
                );
              })}
              {s.items3 && (
                <Box id="4883333" c={c}>
                  {s.items3.map((item, i) => {
                    const id = ITEMS_3_IDS[i]!;
                    return (
                      <Box key={id.box} id={id.box} c={c}>
                        <Heading id={id.title} d={item.title} c={c} />
                        <IconList id={id.list} cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                      </Box>
                    );
                  })}
                </Box>
              )}
              {s.items4 && (
                <Box id="f0982ac" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
                  {s.items4.map((item, i) => {
                    const id = ITEMS_4_IDS[i]!;
                    return (
                      <Box key={id.box} id={id.box} c={c}>
                        <Heading id={id.title} d={item.title} c={c} />
                        <IconList id={id.list} cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                      </Box>
                    );
                  })}
                </Box>
              )}
            </Box>
          </Box>
        )}
        {s.items5 && (
          <Box id="30a0d60" cls="e-grid e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-con e-child" c={c}>
            {s.items5.map((item, i) => {
              const id = ITEMS_5_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <Box id={id.box2} c={c}>
                    <Heading id={id.title} d={item.title} c={c} />
                    <IconList id={id.list} cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                  </Box>
                </Box>
              );
            })}
          </Box>
        )}
        {s.items6 && (
          <Box id="5b7a88c" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
            {s.items6.map((item, i) => {
              const id = ITEMS_6_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  {item.title && <Heading id={id.title} d={item.title} c={c} />}
                  <IconList id={id.list} cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                </Box>
              );
            })}
          </Box>
        )}
        {s.items7?.map((item, i) => {
          const id = ITEMS_7_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" c={c}>
              <Box id={id.box2} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <IconList id={id.list} cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
              </Box>
              <Box id={id.box3} c={c}>
                <Heading id={id.title2} d={item.title2} c={c} />
                <IconList id={id.list2} cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list2} c={c} />
              </Box>
            </Box>
          );
        })}
        <Heading id="cd2aaee" cls="elementor-widget__width-initial" d={s.title2} c={c} />
        <Button id="9be1d8c" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-auto" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
