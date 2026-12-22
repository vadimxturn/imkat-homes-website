// "The Benefits of an ADU" (live event layout 1175).
import { Box, Heading, Image, Text } from '@/components/sections/city-live/widgets';
import type { SharedSectionProps } from './context';

export default function EventBenefits({ e, c }: SharedSectionProps<'benefits'>) {
  const s = e.shared.benefits;
  return (
    <Box id="8f9bdeb" cls="e-con-full e-flex e-con e-parent">
      <Box id="958dbc4" cls="e-con-full e-flex e-con e-child">
        <Text id="766bd2d" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.eyebrow} c={c} />
        <Heading id="a4e6dc8" cls="elementor-widget__width-inherit elementor-widget elementor-widget-heading" d={s.title} c={c} />
        <Text id="d5b80c0" cls="elementor-widget__width-inherit elementor-widget elementor-widget-text-editor" d={s.text} c={c} />
      </Box>
      <Box id="946ec7c" cls="e-con-full e-flex e-con e-child">
        <Box id="8750b58" cls="e-con-full e-flex e-con e-child" settings='{"background_background":"classic"}'>
          <Heading id="2c36e27" cls="elementor-widget elementor-widget-heading" d={s.incomeTitle} c={c} />
          <Text id="4b53cbc" cls="elementor-widget elementor-widget-text-editor" d={s.incomeText} c={c} />
        </Box>
        <Box id="166ef4e" cls="e-con-full e-flex e-con e-child">
          <Box id="59e9060" cls="e-con-full e-flex e-con e-child" settings='{"background_background":"classic"}'>
            <Box id="d396833" cls="e-con-full e-flex e-con e-child">
              <Heading id="2e38df4" cls="elementor-widget elementor-widget-heading" d={s.spaceTitle} c={c} />
              <Text id="63471b3" cls="elementor-widget elementor-widget-text-editor" d={s.spaceText} c={c} />
            </Box>
            <Image id="a9f093c" cls="elementor-widget elementor-widget-image" d={s.spacePhoto} c={c} />
          </Box>
          <Box id="d90a162" cls="e-con-full e-flex e-con e-child" settings='{"background_background":"classic"}'>
            <Box id="33b61c8" cls="e-con-full e-flex e-con e-child">
              <Heading id="fdba1a2" cls="elementor-widget elementor-widget-heading" d={s.lifestyleTitle} c={c} />
              <Text id="e21f825" cls="elementor-widget elementor-widget-text-editor" d={s.lifestyleText} c={c} />
            </Box>
          </Box>
          <Box id="729806d" cls="e-con-full e-flex e-con e-child" settings='{"background_background":"classic"}'>
            <Box id="77c749c" cls="e-con-full e-flex e-con e-child">
              <Heading id="b584196" cls="elementor-widget elementor-widget-heading" d={s.processTitle} c={c} />
              <Text id="1632cba" cls="elementor-widget elementor-widget-text-editor" d={s.processText} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="07e3314" cls="e-con-full e-flex e-con e-child">
          <Box id="02db9e2" cls="e-con-full e-flex e-con e-child" settings='{"background_background":"classic"}'>
            <Box id="6db53cd" cls="e-con-full e-flex e-con e-child">
              <Heading id="ece4990" cls="elementor-widget elementor-widget-heading" d={s.retirementTitle} c={c} />
              <Text id="b4e97a6" cls="elementor-widget elementor-widget-text-editor" d={s.retirementText} c={c} />
            </Box>
          </Box>
          <Box id="1339229" cls="e-con-full e-flex e-con e-child" settings='{"background_background":"classic"}'>
            <Box id="4389d9c" cls="e-con-full e-flex e-con e-child">
              <Heading id="097b92b" cls="elementor-widget elementor-widget-heading" d={s.valueTitle} c={c} />
              <Text id="d626cf3" cls="elementor-widget elementor-widget-text-editor" d={s.valueText} c={c} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
