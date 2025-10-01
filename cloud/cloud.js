class CloudsElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  async connectedCallback() {
    // Charger le template HTML depuis le dossier
    const response = await fetch('cloud/cloud.html');
    const html = await response.text();
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = html;
    const template = tempContainer.querySelector('#clouds-template');

    if (template) {
      const content = template.content.cloneNode(true);

      // Créer une balise <link> vers le CSS dans le dossier
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'cloud/cloud.css';

      // Injecter le CSS et le HTML dans le Shadow DOM
      this.shadowRoot.appendChild(link);
      this.shadowRoot.appendChild(content);

    //   animateRotation(this.shadowRoot, '..cloud-container', 15, 8000);
    } else {
      console.error('Template clouds-template introuvable dans cloud.html');
    }
  }
}

customElements.define('clouds-element', CloudsElement);
