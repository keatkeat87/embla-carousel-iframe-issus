import './style.scss'
 
import emblaCarousel from 'embla-carousel';

const sliderElement = document.querySelector<HTMLElement>('.slider')!;
emblaCarousel(sliderElement, {
  container: '.slide-list',
  slides: '.slide',
  align: 'start',
  slidesToScroll: 'auto'
});
