async (page) => {
  const browser = page.context().browser();
  const base = new URL(page.url()).origin;
  const results = [];
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const run = async (scenario, exercise, options = {}, setup) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'no-preference', ...options });
    try {
      if (setup) await setup(context);
      const current = await context.newPage();
      const errors = [];
      current.on('pageerror', error => errors.push(error.message));
      await current.goto(base);
      if (options.javaScriptEnabled !== false) await current.waitForFunction(() => !!document.documentElement.dataset.scrollEngine);
      const evidence = await exercise(current, context);
      assert(!errors.length, `runtime errors: ${errors.join(' | ')}`);
      results.push({ scenario, pass: true, ...evidence });
    } finally { await context.close(); }
  };
  const scrollTo = (current, selector, top = 150) => current.locator(selector).first().evaluate((node, top) => {
    window.scrollTo({ top: node.getBoundingClientRect().top + scrollY - top, behavior: 'instant' });
  }, top);
  const transform = (current, selector) => current.locator(selector).first().evaluate(node => getComputedStyle(node).transform);

  try {
    // 05/11/2026: the stock plate and its loop left the opening. Until the owner's team photo is set
    // (src/data/opening.ts) the sculpture is the visual; once it is, the photo travels in a stable frame.
    await run('opening-media-stays-local-and-the-photo-travels-in-a-stable-frame', async current => {
      const media = await current.evaluate(() => {
        const mediaFile = /\.(jpe?g|png|webp|avif|gif|mp4|webm|mov)(\?|$)/i;
        return {
          plate: document.querySelectorAll('.opening-plate').length,
          video: document.querySelectorAll('video').length,
          photo: document.querySelectorAll('.opening-photo').length,
          sculpture: document.querySelectorAll('#inicio .opening-sculpture .hero-sculpture').length,
          foreignMedia: performance.getEntriesByType('resource')
            .filter(entry => ['img', 'image', 'video', 'audio', 'media'].includes(entry.initiatorType) || mediaFile.test(entry.name))
            .map(entry => entry.name).filter(name => new URL(name).origin !== location.origin),
        };
      });
      assert(media.plate === 0 && media.video === 0 && media.foreignMedia.length === 0, `opening media is not local: ${JSON.stringify(media)}`);
      if (!media.photo) {
        assert(media.sculpture === 1, `without the team photo the sculpture is the opening visual: ${JSON.stringify(media)}`);
        return { photo: false, ...media };
      }
      const frame = () => current.locator('.opening-photo-frame').evaluate(node => ({ top: node.getBoundingClientRect().top + scrollY, transform: getComputedStyle(node).transform }));
      const resting = await frame();
      const start = await transform(current, '.opening-backdrop');
      await current.evaluate(() => scrollTo({ top: 350, behavior: 'instant' }));
      await current.waitForFunction(() => new DOMMatrix(getComputedStyle(document.querySelector('.opening-backdrop')).transform).f > 2);
      const during = await transform(current, '.opening-backdrop');
      const travelling = await frame();
      assert(start !== during && travelling.transform === 'none' && Math.abs(travelling.top - resting.top) < 1, 'the photo did not travel inside a stable frame');
      await current.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await current.waitForFunction(() => Math.abs(new DOMMatrix(getComputedStyle(document.querySelector('.opening-backdrop')).transform).f) < .1);
      return { photo: true, start, during, frame: travelling.transform, reversible: true };
    });

    // 28/11/2026: titles and text blocks enter once (Reveal.tsx), from the side on desktop; the painted seam
    // still follows the scroll.
    await run('chapter-seam-follows-scroll-and-words-reveal-once-from-their-side', async current => {
      await scrollTo(current, '#trabalho', 900);
      await current.waitForFunction(() => Number(document.querySelector('#trabalho').style.getPropertyValue('--chapter-entry')) > .05);
      const waiting = await current.locator('#trabalho').evaluate(node => ({
        progress: node.style.getPropertyValue('--chapter-entry'),
        seam: getComputedStyle(node.querySelector('.chapter-seam')).transform,
        revealed: node.querySelectorAll('[data-revealed]').length,
        title: new DOMMatrix(getComputedStyle(node.querySelector('[data-reveal-title] .reveal-line')).transform).e,
        list: new DOMMatrix(getComputedStyle(node.querySelector('.why-list > li')).transform).e,
      }));
      assert(waiting.revealed === 0 && waiting.title < -1 && waiting.list > 1, `blocks did not wait on their sides: ${JSON.stringify(waiting)}`);
      await scrollTo(current, '#trabalho', 0);
      await current.waitForFunction(() => document.querySelectorAll('#trabalho [data-revealed]').length === 2);
      await current.waitForFunction(() => [...document.querySelectorAll('#trabalho :is([data-reveal-item], .reveal-line)')]
        .every(node => getComputedStyle(node).opacity === '1' && getComputedStyle(node).transform === 'none'));
      await scrollTo(current, '#inicio', 0);
      const kept = await current.locator('#trabalho [data-revealed]').count();
      assert(kept === 2, 'a revealed block was hidden again');
      return { waiting, settled: true, revealedOnce: true };
    });

    await run('header-label-roll-keeps-one-accessible-name', async current => {
      const link = current.locator('.header-nav a').first();
      assert(await current.getByRole('link', { name: 'A gente', exact: true }).count() === 1, 'decorative duplicate changed the accessible name');
      const before = await link.boundingBox();
      await link.hover();
      await current.waitForFunction(() => new DOMMatrix(getComputedStyle(document.querySelector('.header-label-roll')).transform).f < -10);
      assert(JSON.stringify(await link.boundingBox()) === JSON.stringify(before), 'header link hit area moved');
      await link.focus();
      assert(await transform(current, '.header-label-roll') === 'none', 'keyboard focus left the header label moving');
      return { accessibleName: 'A gente', hitAreaStable: true, keyboardImmediate: true };
    });

    await run('footer-letters-follow-mouse-without-cropping-the-last-glyph', async current => {
      await scrollTo(current, '.footer-word', 500);
      await current.waitForFunction(() => document.querySelector('.footer-word').style.getPropertyValue('--word-progress') === '1');
      const word = current.locator('.footer-word');
      const letter = current.locator('.footer-letter').nth(3);
      const bounds = await letter.boundingBox();
      await current.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
      await current.waitForFunction(() => [...document.querySelectorAll('.footer-letter')].some(node => Number(node.style.getPropertyValue('--letter-lift')) > 10));
      const state = await word.evaluate(node => ({
        lifts: [...node.querySelectorAll('.footer-letter')].map(letter => Number(letter.style.getPropertyValue('--letter-lift'))),
        right: node.querySelector('.footer-letter:last-child').getBoundingClientRect().right,
        maskRight: node.querySelector('.footer-letters').getBoundingClientRect().right,
        width: document.documentElement.clientWidth,
      }));
      assert(state.right < state.maskRight - 2 && state.maskRight <= state.width, `last glyph lost its ink margin: ${JSON.stringify(state)}`);
      await current.mouse.move(1, 90);
      await current.waitForFunction(() => [...document.querySelectorAll('.footer-letter')].every(node => Number(node.style.getPropertyValue('--letter-lift')) === 0));
      return state;
    });

    return { passed: results.length, results };
  } catch (error) {
    throw new Error(JSON.stringify({ completed: results, error: error.message }));
  }
}
