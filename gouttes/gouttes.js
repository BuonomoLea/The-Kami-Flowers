class GouttesElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  async connectedCallback() {
    // Charger le template HTML depuis le dossier
    const response = await fetch('gouttes/gouttes.html');
    const html = await response.text();
    const tempContainer = document.createElement('div');
    tempContainer.innerHTML = html;
    const template = tempContainer.querySelector('#gouttes-template');

    if (template) {
      const content = template.content.cloneNode(true);

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'gouttes/gouttes.css';

      this.shadowRoot.appendChild(link);
      this.shadowRoot.appendChild(content);

    } else {
      console.error('Template gouttes-template introuvable dans gouttes.html');
    }
  }
}

customElements.define('gouttes-element', GouttesElement);
