const baseStyles = `
  :host {
    display: inline-flex;
    align-items: center;
    
    span {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: system-ui;
      font-weight: 500;
      box-sizing: border-box;
      color: var(--tui-badge-color, var(--t-color));
      background-color: var(--tui-badge-background-color, var(--t-background));

      &[data-size="l"] {
        min-height: 24px;
        font-size: 13px;
        line-height: 16px;
        padding: 4px 8px;
        border-radius: 100px;
      }

      &[data-size="m"] {
        min-height: 20px;
        font-size: 13px;
        line-height: 16px;
        padding: 2px 6px;
        border-radius: 100px;
      }

      &[data-size="s"] {
        min-height: 16px;
        font-size: 11px;
        line-height: 13px;
        padding: 0 4px;
        border-radius: 100px;
      }

      &[data-appearance="accent-1"] {
        --t-color: #333;
        --t-background: #FFDD2D;
      }

      &[data-appearance="accent-2"] {
        --t-color: #FFF;
        --t-background: #428BF9;
      }
    }
  }
`;

export class TuiBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
    this.forwardAttributes();
  }

  static get observedAttributes() {
    return ["data-size", "data-appearance"];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.forwardAttributes();
    }
  }

  forwardAttributes() {
    const badge = this.shadowRoot.querySelector("span");

    if (!badge) return;

    const size = this.getAttribute("data-size") || "l";
    const appearance = this.getAttribute("data-appearance") || "primary";

    badge.setAttribute("data-size", size);
    badge.setAttribute("data-appearance", appearance);
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>${baseStyles}</style>
      <span>
        <slot></slot>
      </span>
    `;
  }
}
