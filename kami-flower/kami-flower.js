function animateRotation(root, selector, baseAngleStep, duration, extraTransform = '') {
  const elements = root.querySelectorAll(selector);
  const baseRotations = [];
  const rotationSpeed = 360;
  let angleOffset = 0;
  let intervalId;

  elements.forEach((el, i) => {
    const baseRotation = i * baseAngleStep;
    baseRotations.push(baseRotation);
    el.style.transform = `${extraTransform} rotate(${baseRotation}deg)`;

    // Pause au survol
    el.addEventListener('mouseenter', () => clearInterval(intervalId));
    el.addEventListener('mouseleave', () => {
      intervalId = startRotation();
    });
  });

  function startRotation() {
    return setInterval(() => {
      angleOffset = (angleOffset + 1) % rotationSpeed;
      elements.forEach((el, i) => {
        const newAngle = baseRotations[i] + angleOffset;
        el.style.transform = `${extraTransform} rotate(${newAngle}deg)`;
      });
    }, duration / rotationSpeed);
  }

  intervalId = startRotation();
}

class KamiFlower extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  async connectedCallback() {
    // Charger le template HTML depuis le dossier
    const response = await fetch('kami-flower/kami-flower.html');
    const html = await response.text();
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = html;
    const template = tempContainer.querySelector('#kami-flower-template');

    if (template) {
      const content = template.content.cloneNode(true);

      // Créer une balise <link> vers le CSS dans le dossier
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'kami-flower/kami-flower.css';

      // Injecter le CSS et le HTML dans le Shadow DOM
      this.shadowRoot.appendChild(link);
      this.shadowRoot.appendChild(content);

      animateRotation(this.shadowRoot, '.petales-obj', 15, 8000);
    } else {
      console.error('Template kami-flower-template introuvable dans kami-flower.html');
    }
  }
}

customElements.define('kami-flower', KamiFlower);


