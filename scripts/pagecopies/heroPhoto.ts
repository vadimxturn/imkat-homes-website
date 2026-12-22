// The photo a live project, model or package page sets behind its top container, in its own <style> before the page body
export const heroPhotoOf = (html: string, container: string): string | undefined =>
  html.match(/^\s*<style\b[^>]*>([\s\S]*?)<\/style>/)?.[1]?.match(new RegExp(`elementor-element-${container}\\b[^{]*\\{background-image:url\\("([^"]+)"\\)`))?.[1];
