import { DevilFruit } from "./Decor";

// Runs while the HTML is parsed, before the overlay paints: show the intro once per browser session.
const ONCE_PER_SESSION = `try{var k="fruit-intro";if(sessionStorage.getItem(k))document.documentElement.dataset.fruitSeen="1";else sessionStorage.setItem(k,"1")}catch(e){}`;

// The Ope Ope no Mi draws itself, fills red and fades away (CSS only, ~1.9 s, styles/globals.css).
// Purely visual: aria-hidden, no pointer events, hidden for reduced motion and on repeat visits.
const FruitIntro = () => (
  <>
    <script dangerouslySetInnerHTML={{ __html: ONCE_PER_SESSION }} />
    <div aria-hidden="true" className="fruit-intro">
      <DevilFruit intro className="fruit-intro__fruit" />
    </div>
  </>
);

export default FruitIntro;
