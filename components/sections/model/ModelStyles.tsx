// The plan in each style: tabs, and a slider the page script (app.js) turns
import { Container, Shortcode } from '@/components/elementor/Elementor';
import Img from '@/components/ui/Img';
import type { ModelSectionProps } from './context';
import type { ModelStylesSection } from '@/types/templates';

export default function ModelStyles({ ctx }: ModelSectionProps<ModelStylesSection>) {
  const { styles } = ctx.model;
  return (
    <Container id="77c9ac2" layout="boxed" level="parent">
      <Shortcode id="8ecad26">
        <div className="model-style-slider">
          <div className="active-style-name">{styles[0]!.name}</div>
          {styles.length > 1 && ( // a plan with a render in one style only gets no buttons
            <div className="style-tabs">
              {styles.map((style, i) => (
                <button className={i === 0 ? 'style-tab active' : 'style-tab'} data-slide={i} key={style.name}>
                  {style.name}
                </button>
              ))}
            </div>
          )}
          <div className="slick-style-slider">
            {styles.map((style) => (
              <div className="slide-item" key={style.name}>
                <Img src={style.src} alt={style.name} />
              </div>
            ))}
          </div>
        </div>
      </Shortcode>
    </Container>
  );
}
