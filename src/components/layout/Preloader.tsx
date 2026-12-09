

/**
 * Pantalla de carga de marca. Es CSS puro (sin JS en el cliente) para no
 * afectar el rendimiento. Un script inline en <head> agrega la clase
 * `dp-seen` cuando el usuario ya ingresó en esta sesión, y la oculta.
 */
export const PRELOADER_SCRIPT = `try{if(sessionStorage.getItem('dp-seen')){document.documentElement.classList.add('dp-seen')}else{sessionStorage.setItem('dp-seen','1')}}catch(e){}`;

export function Preloader() {
  return (
    <div className="dp-preloader paper-texture" aria-hidden="true">
      <div className="flex flex-col items-center">
        <div className="dp-pre-logo flex flex-col items-center text-bordo">
          <span className="font-serif text-4xl font-semibold tracking-[0.16em] md:text-5xl">DON ARMANDO</span>
        </div>
        <svg viewBox="0 0 120 120" className="mt-8 h-28 w-28" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g className="dp-box">
            <rect x="22" y="52" width="76" height="52" fill="#fff" stroke="#642C42" strokeWidth="1.6" />
            <rect x="16" y="40" width="88" height="14" fill="#F1E3E6" stroke="#642C42" strokeWidth="1.6" />
          </g>
          <path className="dp-ribbon-v" pathLength={100} d="M60 40 V104" stroke="#773B59" strokeWidth="5" />
          <path className="dp-ribbon-h" pathLength={100} d="M22 76 H98" stroke="#773B59" strokeWidth="3" />
          <g transform="translate(36 14)">
            <path className="dp-bow" pathLength={120} d="M24 26 C18 10 4 10 4 18 C4 27 18 28 24 26 C30 28 44 27 44 18 C44 10 30 10 24 26Z" stroke="#642C42" strokeWidth="2" />
            <g className="dp-bow-fill">
              <circle cx="24" cy="26" r="3.2" fill="#642C42" />
            </g>
          </g>
        </svg>
        <p className="dp-pre-tag mt-6 font-serif text-lg italic text-ciruela">Cada detalle cuenta.</p>
      </div>
    </div>
  );
}
