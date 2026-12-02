import { DevilFruit } from "./Decor";

// Runs while the HTML is parsed, before the overlay paints: show the intro once per browser session.
const ONCE_PER_SESSION = `try{var k="fruit-intro";if(sessionStorage.getItem(k))document.documentElement.dataset.fruitSeen="1";else sessionStorage.setItem(k,"1")}catch(e){}`;

// The Ope Ope no Mi draws itself, the coloured fruit fades in under the sketch, then the overlay
// fades away (CSS only, ~2.5 s, styles/globals.css). Two layers keep it smooth while the page
// hydrates: only the light sketch repaints per frame; the fruit and overlay just animate opacity /
// transform, which the compositor runs off the main thread.
// Purely visual: aria-hidden, no pointer events, hidden for reduced motion and on repeat visits.
const FruitIntro = () => (
  <>
    <script dangerouslySetInnerHTML={{ __html: ONCE_PER_SESSION }} />
    <div aria-hidden="true" className="fruit-intro">
      <div className="fruit-intro__stage">
        <DevilFruit className="fruit-intro__final" />
        <DevilFruit intro className="fruit-intro__sketch" />
      </div>
    </div>
  </>
);

export default FruitIntro;
