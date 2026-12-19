// The event itself: title, text, map and the reservation card, which the live layout draws twice
// (after the text on phones and tablets, beside it on computers) (live event layout 1175).
import { eventForm } from '@/lib/data/eventPages';
import { Box, Form, GoogleMap, Heading, IconBox, Image, Text } from '@/components/sections/city-live/widgets';
import type { EventSectionProps } from './context';
import type { IconBoxData } from '@/types/cityPageWidgets';

export default function EventDetails({ e, c }: EventSectionProps) {
  const s = e.shared.details;
  const box = (title: string, icon?: string): IconBoxData => ({ titleTag: 'h3', title, ...(icon !== undefined && { icon }) });
  const place = box(e.place, s.icons.place);
  const start = box(e.startTime, s.icons.time);
  const end = box(e.endTime && `- ${e.endTime}`);
  const date = box(e.date, s.icons.date);
  const host = e.host;
  return (
    <Box id="0fe0aa2" cls="e-con-full e-flex e-con e-parent">
      <Box id="59ad7ce" cls="e-con-full e-flex e-con e-child">
        <Heading id="98dcb45" cls="elementor-widget elementor-widget-heading" d={{ tag: 'h1', html: e.title }} c={c} />
        {e.introHtml !== undefined && <Text id="62789c8" cls="elementor-widget elementor-widget-text-editor" d={e.introHtml} c={c} />}
        <Heading id="162ce05" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-heading" d={s.learnTitle} c={c} />
        {e.learnHtml !== undefined && <Text id="b9c851e" cls="event_learn elementor-widget elementor-widget-text-editor" d={e.learnHtml} c={c} />}
        <Box id="af00a8a" cls="e-con-full h-fit elementor-hidden-widescreen elementor-hidden-desktop e-flex e-con e-child" settings='{"background_background":"classic"}'>
          <Heading id="9d49441" cls="elementor-widget elementor-widget-heading" d={s.rsvpTitle} c={c} />
          <IconBox id="b537550" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default elementor-widget elementor-widget-icon-box" d={place} c={c} />
          <Box id="4c00f6c" cls="e-con-full single-event-timing e-flex e-con e-child">
            <Box id="4cc8af4" cls="e-con-full e-flex e-con e-child">
              <IconBox id="50cb236" cls="elementor-position-inline-start elementor-widget__width-auto elementor-mobile-position-inline-start elementor-view-default elementor-widget elementor-widget-icon-box" d={start} c={c} />
              <IconBox id="78f88ec" cls="elementor-widget__width-auto elementor-widget elementor-widget-icon-box" d={end} c={c} />
            </Box>
            <Box id="0908716" cls="e-con-full e-flex e-con e-child">
              <IconBox id="fb2ed63" cls="elementor-position-inline-start elementor-widget__width-inherit elementor-mobile-position-inline-start elementor-view-default elementor-widget elementor-widget-icon-box" d={date} c={c} />
            </Box>
          </Box>
          <Form id="afaa331" cls="event-form elementor-button-align-stretch elementor-widget elementor-widget-global elementor-global-26563 elementor-widget-form" settings='{"step_next_label":"Next","step_previous_label":"Previous","button_width":"100","step_type":"number_text","step_icon_shape":"circle"}' d={eventForm(e, 'afaa331')} c={c} />
          <Heading id="2ef5b1d" cls="elementor-widget elementor-widget-heading" d={s.rsvpNote} c={c} />
        </Box>
        <Heading id="6c55022" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile elementor-widget elementor-widget-heading" d={s.expertsTitle} c={c} />
        <Box id="20daf90" cls="e-con-full e-flex e-con e-child">
          <Box id="2902388" cls="e-con-full e-flex e-con e-child">
            {host && <Image id="0c5a360" cls="elementor-widget elementor-widget-image" d={host.photo} eager={1} c={c} />}
          </Box>
          <Box id="0ca7300" cls="e-con-full e-flex e-con e-child">
            {host && (
              <>
                <Heading id="aceac61" cls="elementor-widget elementor-widget-heading" d={{ tag: 'h4', html: host.name }} c={c} />
                <Heading id="12be344" cls="elementor-widget elementor-widget-heading" d={{ tag: 'h5', html: host.role }} c={c} />
                <Text id="8272efc" cls="elementor-widget elementor-widget-text-editor" d={host.bio} c={c} />
              </>
            )}
          </Box>
        </Box>
        {e.mapAddress && <GoogleMap id="249c4e3" cls="elementor-widget__width-inherit elementor-widget elementor-widget-google_maps" d={{ address: e.mapAddress, zoom: 11 }} c={c} />}
      </Box>
      <Box id="60eb886" cls="e-con-full e-transform h-fit elementor-hidden-mobile elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic","_transform_translateY_effect":{"unit":"px","size":-90,"sizes":[]},"_transform_translateX_effect":{"unit":"px","size":"","sizes":[]},"_transform_translateX_effect_widescreen":{"unit":"px","size":"","sizes":[]},"_transform_translateX_effect_tablet":{"unit":"px","size":"","sizes":[]},"_transform_translateX_effect_mobile":{"unit":"px","size":"","sizes":[]},"_transform_translateY_effect_widescreen":{"unit":"px","size":"","sizes":[]},"_transform_translateY_effect_tablet":{"unit":"px","size":"","sizes":[]},"_transform_translateY_effect_mobile":{"unit":"px","size":"","sizes":[]}}'>
        <Heading id="548c103" cls="elementor-widget elementor-widget-heading" d={s.rsvpTitle} c={c} />
        <IconBox id="0933c43" cls="elementor-position-inline-start elementor-view-default elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={place} c={c} />
        <Box id="39a0959" cls="e-con-full e-flex e-con e-child">
          <Box id="dd42228" cls="e-con-full e-flex e-con e-child">
            <IconBox id="61d7e85" cls="elementor-position-inline-start elementor-widget__width-auto elementor-view-default elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={start} c={c} />
            <IconBox id="697414f" cls="elementor-widget__width-auto elementor-widget elementor-widget-icon-box" d={end} c={c} />
          </Box>
          <Box id="7f305d3" cls="e-con-full e-flex e-con e-child">
            <IconBox id="903bd76" cls="elementor-position-inline-start elementor-widget__width-inherit elementor-view-default elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={date} c={c} />
          </Box>
        </Box>
        <Form id="faa4cec" cls="event-form elementor-button-align-stretch elementor-widget elementor-widget-global elementor-global-26563 elementor-widget-form" settings='{"step_next_label":"Next","step_previous_label":"Previous","button_width":"100","step_type":"number_text","step_icon_shape":"circle"}' d={eventForm(e, 'faa4cec')} c={c} />
        <Heading id="affc531" cls="elementor-widget elementor-widget-heading" d={s.rsvpNote} c={c} />
      </Box>
    </Box>
  );
}
