// Edit your details here.
export const profile = {
  name: 'Amna Atiq',
  title: 'Graphic Designer',
  email: 'rajpootamna393@gmail.com',
  location: 'Faisalabad, Pakistan',
  // Add real profile URLs here and they will appear in the Contact section.
  linkedin: '',
  behance: '',
}
const w = (f) => `/work/${f}`
const it = (f, alt, width, height, caption, thumb) => ({ src: thumb ? w(thumb) : w(f), full: w(f), alt, width, height, caption })

export const projects = [
  { id: 'certificate', title: 'Adobe Certified Professional', category: 'Certification',
    desc: 'Proudly earned this professional certification from Adobe, recognizing my skills and knowledge in Graphic Design and Illustration using Adobe Illustrator.',
    layout: 'single',
    items: [it('certificate.jpg', 'Adobe Certified Professional certificate awarded to Amna Atiq', 720, 558)] },
  { id: 'logos', title: 'Logo Designs', category: 'Brand identity',
    desc: 'A set of brand marks, each shown on a neutral tile so the original colours and proportions are untouched.',
    layout: 'logos',
    items: [
      it('logo-search-pro.png', 'Search Pro logo', 2500, 2500, 'Search Pro'),
      it('logo-talent-quest.png', 'Talent Quest logo', 2500, 2500, 'Talent Quest'),
      it('logo-eclat-luxe.png', 'Eclat Luxe logo', 522, 556, 'Eclat Luxe'),
      it('logo-concierge.png', 'Concierge logo', 612, 792, 'Concierge'),
      it('logo-royal-essence.png', 'Royal Essence logo', 1122, 1402, 'Royal Essence'),
    ] },
  { id: 'mockups', title: 'Mockup Designs', category: 'Mockups',
    desc: 'Two presentation mockups: a music player app interface and a branded letterhead.',
    layout: 'mockups',
    items: [
      it('mockup-music-app.png', 'Music app interface shown on two phones', 1117, 745, 'Music app interface'),
      it('mockup-letterhead.png', 'Royal Essence letterhead on a desk', 710, 867, 'Royal Essence letterhead'),
    ] },
  { id: 'poster', title: 'Poster Design', category: 'Print & poster',
    desc: 'A folk music concert poster with illustrated performers, a clear details panel and a warm, paper-toned palette. Open it to see the full design.',
    layout: 'split',
    items: [it('poster-folk-concert.png', 'Folk Music Concert poster', 676, 898)] },
  { id: 'menu', title: 'Restaurant Menu Kit', category: 'Branding & print',
    desc: 'A complete menu system for Etoile Restaurant: cover, cuisine pages, desserts and an about page, tied together by one plum palette and floral corners.',
    layout: 'menu',
    items: [
      it('menu-1-cover.png', 'Etoile Restaurant menu cover', 2481, 3508, 'Cover', 'menu-1-cover-thumb.webp'),
      it('menu-2-pk-tr.png', 'Pakistani and Turkish cuisine menu page', 2481, 3508, 'Pakistani & Turkish', 'menu-2-pk-tr-thumb.webp'),
      it('menu-3-cn-us.png', 'Chinese and American cuisine menu page', 2481, 3508, 'Chinese & American', 'menu-3-cn-us-thumb.webp'),
      it('dessert-coffee.jpg', 'Dessert and coffee menu page', 720, 1005, 'Dessert & coffee'),
      it('menu-5-about.png', 'Etoile Restaurant about page', 2481, 3508, 'About & address', 'menu-5-about-thumb.webp'),
    ] },
]
